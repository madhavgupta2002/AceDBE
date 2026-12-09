#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import os
import json
import time
import urllib.request
import shutil
import re
import argparse
import threading
from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor, as_completed

DEFAULT_WORKERS = 8      # parallel PDF downloads (I/O bound)
DOWNLOAD_RETRIES = 3     # attempts per PDF, with backoff, for flaky or throttled responses
_print_lock = threading.Lock()

def log(msg):
    with _print_lock:
        print(msg, flush=True)

def sanitize_name(name):
    # Sanitize characters to match standard OS filesystem structures
    return "".join([c if c.isalnum() or c in " .-_()" else "_" for f in name for c in f]).strip()

def get_module_key(chapter_name):
    # If the chapter is a Module (e.g. "Module 1 - Intro"), extract "1"
    match = re.search(r'Module\s*(\d+)', chapter_name, re.IGNORECASE)
    if match:
        return match.group(1)
    return chapter_name

def merge_pdfs(pdf_list, output_path):
    if not pdf_list:
        return False

    # 1. Try pypdf
    try:
        from pypdf import PdfWriter
        merger = PdfWriter()
        added_count = 0
        for pdf in pdf_list:
            try:
                merger.append(pdf)
                added_count += 1
            except Exception:
                pass
        if added_count > 0:
            merger.write(output_path)
            merger.close()
            return True
    except Exception:
        pass

    # 2. Try PyPDF2
    try:
        from PyPDF2 import PdfMerger
        merger = PdfMerger()
        added_count = 0
        for pdf in pdf_list:
            try:
                merger.append(pdf)
                added_count += 1
            except Exception:
                pass
        if added_count > 0:
            merger.write(output_path)
            merger.close()
            return True
    except Exception:
        pass

    # 3. Try PyMuPDF (fitz)
    try:
        import fitz
        result_pdf = fitz.open()
        added_count = 0
        for pdf in pdf_list:
            try:
                with fitz.open(pdf) as pdf_doc:
                    result_pdf.insert_pdf(pdf_doc)
                    added_count += 1
            except Exception:
                pass
        if added_count > 0:
            result_pdf.save(output_path)
            result_pdf.close()
            return True
    except Exception:
        pass

    return False

def download_pdf(url, path):
    """Downloads one PDF to a .part file and renames it, so a failed download never looks finished."""
    tmp = path + ".part"
    last_err = None
    for attempt in range(1, DOWNLOAD_RETRIES + 1):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
            with urllib.request.urlopen(req, timeout=30) as response, open(tmp, 'wb') as out_file:
                shutil.copyfileobj(response, out_file)
            os.replace(tmp, path)
            return None
        except Exception as e:
            last_err = e
            if os.path.exists(tmp):
                os.remove(tmp)
            if attempt < DOWNLOAD_RETRIES:
                time.sleep(2 ** attempt)  # 2s, 4s
    return str(last_err)

def merge_job(job):
    paths, joined_path = job
    return joined_path, merge_pdfs(paths, joined_path)

def process_payload(json_filepath, workers=DEFAULT_WORKERS):
    print(f"\nReading dataset payload: {json_filepath}...")
    try:
        with open(json_filepath, 'r', encoding='utf-8') as f:
            data = json.load(f)
    except Exception as e:
        print(f"[ERROR] Failed to read JSON file: {str(e)}")
        return

    courses = data.get("courses", [])
    print(f"Discovered {len(courses)} compiled subject(s) inside this archive.")

    downloads = []   # (url, path, label) across every course, fetched in one parallel pool
    merges = []      # (ordered pdf paths, joined path) per module, merged after downloads finish

    # ---- Stage 1: write text, links and video files; collect PDF jobs ----
    for course_data in courses:
        course_name = sanitize_name(course_data.get("courseName", "Course"))
        chapters = course_data.get("chapters", {})

        print(f"\n{'='*60}")
        print(f"PROCESSING COURSE: {course_name}")
        print(f"{'='*60}")

        # Master video directory index for the entire course
        master_videos = {}

        for chap_name, storage in chapters.items():
            safe_chapter = sanitize_name(chap_name)
            folder_prefix = os.path.join("IIMBx Parsed", course_name, safe_chapter)
            os.makedirs(folder_prefix, exist_ok=True)

            print(f"\n-> Folder: {safe_chapter}")

            # 1. Generate Chapter Text.txt
            texts = storage.get("texts", [])
            if texts:
                combined_text = f"Course: {course_name}\n{chap_name}\n{'='*72}\n\n"
                for item in texts:
                    combined_text += f"UNIT: {item['title']}\n{'-'*72}\n\n"
                    combined_text += f"{item['body']}\n\n{'='*72}\n\n"
                text_path = os.path.join(folder_prefix, "Text.txt")
                with open(text_path, 'w', encoding='utf-8') as tf:
                    tf.write(combined_text)
                print("   [WRITTEN] Text.txt")

            # 2. Accumulate Videos for Master Videos.json
            videos = storage.get("videos", [])
            if videos:
                module_key = get_module_key(chap_name)
                if module_key in master_videos:
                    for v in videos:
                        if v not in master_videos[module_key]:
                            master_videos[module_key].append(v)
                else:
                    master_videos[module_key] = list(videos)

            # 3. Generate Practice Questions.txt
            questions = storage.get("questions", [])
            if questions:
                qa_index = f"Practice and Assessments links for: {chap_name}\n\n"
                for idx, q in enumerate(questions):
                    qa_index += f"{idx + 1}. {q['title']}\nLink: {q['url']}\n\n"
                qa_path = os.path.join(folder_prefix, "Practice Questions.txt")
                with open(qa_path, 'w', encoding='utf-8') as qf:
                    qf.write(qa_index)
                print(f"   [WRITTEN] Practice Questions.txt ({len(questions)} links)")

            # 4. Transcript.txt index now; PDFs are queued for the parallel download stage
            transcripts = storage.get("transcripts", [])
            if transcripts:
                urls_list = "\n".join([t['url'] for t in transcripts])
                trans_index_path = os.path.join(folder_prefix, "Transcript.txt")
                with open(trans_index_path, 'w', encoding='utf-8') as trf:
                    trf.write(urls_list)
                print(f"   [WRITTEN] Transcript.txt index ({len(transcripts)} PDFs queued)")

                pdf_folder = os.path.join(folder_prefix, "Transcripts")
                os.makedirs(pdf_folder, exist_ok=True)
                pdf_paths = []
                for idx, t in enumerate(transcripts):
                    pdf_basename = t['filename'].replace('.pdf', '') if t['filename'] else t['unitTitle']
                    safe_pdf_name = f"{idx + 1:02d}_{sanitize_name(pdf_basename)}.pdf"
                    pdf_path = os.path.join(pdf_folder, safe_pdf_name)
                    pdf_paths.append(pdf_path)
                    if not os.path.exists(pdf_path):
                        downloads.append((t['url'], pdf_path, f"{course_name} / {safe_chapter} / {safe_pdf_name}"))

                joined_folder = os.path.join("IIMBx Parsed", course_name, "Joined Transcripts")
                os.makedirs(joined_folder, exist_ok=True)
                merges.append((pdf_paths, os.path.join(joined_folder, f"{safe_chapter}.pdf")))

        # Write Master Videos.json inside the root Course folder
        if master_videos:
            course_root_folder = os.path.join("IIMBx Parsed", course_name)
            os.makedirs(course_root_folder, exist_ok=True)
            video_path = os.path.join(course_root_folder, "Videos.json")
            with open(video_path, 'w', encoding='utf-8') as vf:
                json.dump(master_videos, vf, indent=4)
            print(f"\n[WRITTEN] Master Videos.json saved in the subject root folder.")

    # ---- Stage 2: download every PDF in parallel ----
    failed = []
    if downloads:
        print(f"\n[DOWNLOADING] {len(downloads)} PDFs with {workers} parallel downloads...")
        started = time.time()
        done = 0
        with ThreadPoolExecutor(max_workers=workers) as pool:
            futures = {pool.submit(download_pdf, url, path): label for url, path, label in downloads}
            for future in as_completed(futures):
                done += 1
                err = future.result()
                if err:
                    failed.append(futures[future])
                    log(f"   ({done}/{len(downloads)}) [ERROR] {futures[future]}: {err}")
                else:
                    log(f"   ({done}/{len(downloads)}) Downloaded: {futures[future]}")
        print(f"[DOWNLOADED] {len(downloads) - len(failed)}/{len(downloads)} in {time.time() - started:.1f}s")
    else:
        print("\n[DOWNLOADING] Nothing to download (all PDFs already present).")

    # ---- Stage 3: merge each module's PDFs, one process per module ----
    merge_jobs = [([p for p in paths if os.path.exists(p)], joined) for paths, joined in merges]
    merge_jobs = [job for job in merge_jobs if job[0]]
    if merge_jobs:
        print(f"\n[MERGING] {len(merge_jobs)} module transcript PDFs...")
        try:
            with ProcessPoolExecutor(max_workers=min(len(merge_jobs), os.cpu_count() or 2)) as pool:
                results = list(pool.map(merge_job, merge_jobs))
        except Exception as e:  # e.g. process pools unavailable; fall back to one at a time
            print(f"   [WARNING] Parallel merge unavailable ({e}); merging sequentially")
            results = [merge_job(job) for job in merge_jobs]
        for joined_path, ok in results:
            rel = os.path.relpath(joined_path, "IIMBx Parsed")
            print(f"   [JOINED] {rel}" if ok else f"   [WARNING] Could not merge {rel} (install 'pypdf', 'PyPDF2', or 'pymupdf').")

    if failed:
        print(f"\n[WARNING] {len(failed)} PDF(s) failed; re-run the script to retry only those:")
        for label in failed:
            print(f"   - {label}")

    # Move the unified payload database file into the top-level 'IIMBx Parsed' directory.
    # Kept in place when downloads failed so a re-run can retry them.
    if failed:
        return
    try:
        parsed_dir = "IIMBx Parsed"
        os.makedirs(parsed_dir, exist_ok=True)
        dest_json_path = os.path.join(parsed_dir, os.path.basename(json_filepath))
        shutil.move(json_filepath, dest_json_path)
        print(f"\nMoved {json_filepath} to: {dest_json_path}")
    except Exception as e:
        print(f"\n[WARNING] Could not move database file: {str(e)}")

def main():
    parser = argparse.ArgumentParser(description="Organize download.json and fetch transcript PDFs in parallel.")
    parser.add_argument("--workers", type=int, default=DEFAULT_WORKERS,
                        help=f"parallel PDF downloads (default {DEFAULT_WORKERS})")
    args = parser.parse_args()

    print("=========================================================")
    print("IIMBx Unified Database Organizer & Downloader")
    print("=========================================================")
    
    target_file = 'download.json'
    if not os.path.exists(target_file):
        print(f"Error: '{target_file}' not found.")
        print("Please verify that 'download.json' is located in the same directory as this script.")
        return

    process_payload(target_file, max(1, args.workers))
    print("\nProcess finished! Your folders are organized under 'IIMBx Parsed/'.")

if __name__ == '__main__':
    main()