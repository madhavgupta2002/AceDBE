import { QuestionFile, IIMBQuestion, Question } from './types';
import { bankImageBase, resolveImages } from './questionImages';

const resolveOptions = <T extends Record<string, string | undefined> | undefined>(options: T, base: string): T =>
  (options && Object.fromEntries(Object.entries(options).map(([k, v]) => [k, resolveImages(v, base)]))) as T;

// Convert IIMB question format to internal format
function convertToInternalFormat(
  iimbQuestion: IIMBQuestion,
  source?: string,
  subjectCode?: string,
  bankType?: 'CLA' | 'Exam' | 'Custom'
): Question {
  // Check if question is subjective
  const isSubjective = iimbQuestion.question_type === 'SUBJECTIVE' || !iimbQuestion.correct_option_label;

  // Parse comma-separated correct answers (e.g., "A, B, C" -> ["A", "B", "C"])
  // For subjective questions, this will be an empty array
  const correctAnswers = iimbQuestion.correct_option_label
    ? iimbQuestion.correct_option_label
      .split(',')
      .map(ans => ans.trim())
      .filter(ans => ans.length > 0)
    : [];

  // Bank-relative image file names become site paths here, once, for every view (quiz, review, print, export).
  const base = subjectCode && bankType && source ? bankImageBase(subjectCode, bankType, source) : '';
  const img = (t?: string) => (base ? resolveImages(t, base) : t);
  const opts = <T extends Record<string, string | undefined> | undefined>(o: T): T => (base ? resolveOptions(o, base) : o);

  return {
    id: iimbQuestion.question_id,
    text: img(iimbQuestion.question_text) ?? '',
    options: opts(iimbQuestion.options),
    correctAnswer: correctAnswers,
    module: iimbQuestion.module,
    source: source,
    subjectCode: subjectCode,
    bankType: bankType,
    explanation: img(iimbQuestion.explaination || iimbQuestion.explanation), // Handle typo in JSON
    isSubjective: isSubjective,
    variantLabel: iimbQuestion.variant_label,
    variants: iimbQuestion.variants?.map(variant => ({
      id: variant.id,
      label: variant.label,
      text: img(variant.question_text) ?? '',
      options: opts(variant.options),
      explanation: img(variant.explanation),
    })),
  };
}

/** Static URL of a bank file. Banks are served straight from the CDN (no serverless function per load). */
export function bankFileUrl(bankType: 'CLA' | 'Exam' | 'Custom', subjectCode: string, bankName: string): string {
  return `/data/Subjects/${[subjectCode, bankType, `${bankName}.json`].map(encodeURIComponent).join('/')}`;
}

// Load a question file from public/data
export async function loadQuestionFile(
  bankType: 'CLA' | 'Exam' | 'Custom',
  subjectCode: string,
  bankName: string
): Promise<QuestionFile | null> {
  try {
    const response = await fetch(bankFileUrl(bankType, subjectCode, bankName));

    if (!response.ok) {
      console.error(`Failed to load questions: ${response.statusText}`);
      return null;
    }

    const data: QuestionFile = await response.json();
    return data;
  } catch (error) {
    console.error(`Error loading question file:`, error);
    return null;
  }
}

// Sort modules numerically when possible, falling back to string comparison
export const compareModules = (a: string | number, b: string | number): number => {
  const na = typeof a === 'number' ? a : parseInt(a.toString(), 10);
  const nb = typeof b === 'number' ? b : parseInt(b.toString(), 10);
  if (!Number.isNaN(na) && !Number.isNaN(nb)) return na - nb;
  return a.toString().localeCompare(b.toString());
};

// One entry per bank in public/data/banks.json (built by scripts/build-bank-manifest.js)
interface BankManifestEntry {
  bankName: string;
  displayName: string;
  modules: (string | number)[];
  exam_date?: string;
}

export type BankManifest = Record<string, Partial<Record<'CLA' | 'Exam' | 'Custom', BankManifestEntry[]>>>;

let manifestPromise: Promise<BankManifest> | null = null;

// Fetched once per page load; the file lists every subject, so switching subjects costs nothing extra.
export function loadBankManifest(): Promise<BankManifest> {
  if (!manifestPromise) {
    manifestPromise = fetch('/data/banks.json').then(response => {
      if (!response.ok) throw new Error(`Failed to load bank manifest: ${response.statusText}`);
      return response.json() as Promise<BankManifest>;
    });
    manifestPromise.catch(() => {
      manifestPromise = null; // let a retry fetch again
    });
  }
  return manifestPromise;
}

const BATCH_PREFIX = /^Batch\s+(\d+)\s+(.+)$/i;

/**
 * Display name of a bank among its siblings (same subject and bank type). Files stay "Batch 1 CLA", "Batch 2 CLA", …;
 * the site shows just the kind when only one batch has a bank of that kind (other batches share it unless stated),
 * and "<kind> · Batch 1" / "<kind> · Batch 2" when several batches have their own. "CLA" is shown as "Module Quizzes".
 */
export function bankDisplayLabel(bankName: string, siblingNames: string[]): string {
  const group = bankBatchGroup(bankName, siblingNames);
  if (group) return `${group.label} · ${group.batch}`;
  const m = bankName.match(BATCH_PREFIX);
  return m ? shownKind(m[2].trim()) : bankName;
}

// "CLA" banks are the graded module quizzes; the site calls them that instead of the IIMB acronym.
const shownKind = (kind: string) => (kind.toUpperCase() === 'CLA' ? 'Module Quizzes' : kind);

/**
 * When several batches have their own bank of the same kind ("Batch 1 CLA", "Batch 2 CLA"), the shared label and this
 * bank's batch, so the selector can show them as one card with a row per batch. Null for a bank that stands alone.
 */
export function bankBatchGroup(bankName: string, siblingNames: string[]): { label: string; batch: string } | null {
  const m = bankName.match(BATCH_PREFIX);
  if (!m) return null;
  const kind = m[2].trim();
  const sameKind = (name: string) => {
    const s = name.match(BATCH_PREFIX);
    return s ? s[2].trim().toLowerCase() === kind.toLowerCase() : name.trim().toLowerCase() === kind.toLowerCase();
  };
  const others = siblingNames.filter(n => n !== bankName && sameKind(n));
  return others.length > 0 ? { label: shownKind(kind), batch: `Batch ${m[1]}` } : null;
}

// Load and convert questions for quiz
export async function loadQuestions(
  bankType: 'CLA' | 'Exam' | 'Custom',
  subjectCode: string,
  bankName: string
): Promise<Question[]> {
  const questionFile = await loadQuestionFile(bankType, subjectCode, bankName);

  if (!questionFile || !questionFile.questions) {
    return [];
  }

  const questions = convertFileToQuestions(questionFile, bankName, subjectCode, bankType);
  if (bankType === 'Exam') return questions;
  let siblings: string[] = [bankName];
  try {
    siblings = ((await loadBankManifest())[subjectCode]?.[bankType] ?? []).map(b => b.bankName);
  } catch {
    /* label falls back to the raw bank name */
  }
  const label = bankDisplayLabel(bankName, siblings);
  return questions.map(q => ({ ...q, sourceLabel: label }));
}

/**
 * Converts a whole bank. Passage entries (`is_passage`) are not questions: their text is attached to every
 * question whose `passage_id` points at them.
 */
export function convertFileToQuestions(
  file: QuestionFile,
  source?: string,
  subjectCode?: string,
  bankType?: 'CLA' | 'Exam' | 'Custom'
): Question[] {
  const passages = new Map<string, string>();
  const members = new Map<string, number>();
  for (const q of file.questions) {
    if (q.is_passage) {
      const base = subjectCode && bankType && source ? bankImageBase(subjectCode, bankType, source) : '';
      passages.set(String(q.question_id), base ? resolveImages(q.question_text, base) : q.question_text);
    }
    else if (q.passage_id) members.set(q.passage_id, (members.get(q.passage_id) ?? 0) + 1);
  }
  const seen = new Map<string, number>();
  const out: Question[] = [];
  for (const q of file.questions) {
    if (q.is_passage) continue;
    const question = convertToInternalFormat(q, source, subjectCode, bankType);
    const text = q.passage_id ? passages.get(q.passage_id) : undefined;
    if (q.passage_id && text) {
      const index = (seen.get(q.passage_id) ?? 0) + 1;
      seen.set(q.passage_id, index);
      question.passage = { id: q.passage_id, text, index, total: members.get(q.passage_id) ?? index };
    }
    out.push(question);
  }
  return out;
}

// Set with modules info
export interface SetWithModules {
  bankName: string;
  displayName: string;
  modules: (string | number)[];
  bankType: 'CLA' | 'Exam' | 'Custom';
  exam_date?: string; // Optional exam date for sorting
  /** Set when other batches have their own bank of the same kind: shown together in one card. */
  batchGroup?: { label: string; batch: string };
}

// Get all sets with their modules for a subject
export async function getSetsWithModules(
  subjectCode: string
): Promise<{ cla: SetWithModules[]; exam: SetWithModules[]; custom: SetWithModules[] }> {
  const entry = (await loadBankManifest())[subjectCode] ?? {};

  const getModulesForBanks = (bankType: 'CLA' | 'Exam' | 'Custom'): SetWithModules[] => {
    const siblings = (entry[bankType] ?? []).map(b => b.bankName);
    const setsWithModules: SetWithModules[] = (entry[bankType] ?? []).map(bank => ({
      bankName: bank.bankName,
      displayName: bankType === 'Exam' ? bank.displayName : bankDisplayLabel(bank.bankName, siblings),
      ...(bankType !== 'Exam' && bankBatchGroup(bank.bankName, siblings)
        ? { batchGroup: bankBatchGroup(bank.bankName, siblings) as { label: string; batch: string } }
        : {}),
      modules: [...bank.modules].sort(compareModules),
      bankType,
      exam_date: bank.exam_date,
    }));

    // Sort exam sets chronologically by date
    if (bankType === 'Exam') {
      setsWithModules.sort((a, b) => {
        if (!a.exam_date && !b.exam_date) return 0;
        if (!a.exam_date) return 1;
        if (!b.exam_date) return -1;

        // Parse dates in "DD Month YYYY" format
        const parseDate = (dateStr: string): Date => {
          const months: { [key: string]: number } = {
            'January': 0, 'February': 1, 'March': 2, 'April': 3,
            'May': 4, 'June': 5, 'July': 6, 'August': 7,
            'September': 8, 'October': 9, 'November': 10, 'December': 11
          };

          const parts = dateStr.split(' ');
          if (parts.length === 3) {
            const day = parseInt(parts[0]);
            const month = months[parts[1]];
            const year = parseInt(parts[2]);
            return new Date(year, month, day);
          }
          return new Date(0); // Return epoch if parsing fails
        };

        const dateA = parseDate(a.exam_date);
        const dateB = parseDate(b.exam_date);
        return dateA.getTime() - dateB.getTime();
      });
    }

    return setsWithModules;
  };

  return { cla: getModulesForBanks('CLA'), exam: getModulesForBanks('Exam'), custom: getModulesForBanks('Custom') };
}
