'use client';

import { useSearchParams } from 'next/navigation';
import QuizApp from './QuizApp';

/** Reads the query string on the client so the subject page itself can be static (no render per visit). */
export default function QuizRoute({ subjectCode }: { subjectCode: string }) {
  const searchParams = useSearchParams();
  const autoExam = searchParams.get('exam') || searchParams.get('bank') || undefined;
  return <QuizApp subjectCode={subjectCode} autoExam={autoExam} autoReview={searchParams.get('review') === 'cbt'} />;
}
