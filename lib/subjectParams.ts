import fs from 'fs';
import path from 'path';
import { SUBJECTS } from './subjectMapping';

/**
 * Every `[subject]` route segment, so subject and notes pages are prerendered at build time and served from
 * the CDN instead of rendering on each visit. Covers both data folders and mapped codes.
 */
export function subjectStaticParams(): { subject: string }[] {
  const dir = path.join(process.cwd(), 'public', 'data', 'Subjects');
  const folders = fs.existsSync(dir)
    ? fs.readdirSync(dir).filter(f => fs.statSync(path.join(dir, f)).isDirectory())
    : [];
  const codes = SUBJECTS.flatMap(s => s.aliases.map(a => a.code)).filter(Boolean);
  return Array.from(new Set([...folders, ...codes])).sort().map(subject => ({ subject }));
}
