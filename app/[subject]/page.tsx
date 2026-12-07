import QuizRoute from '@/components/QuizRoute';
import { Metadata } from 'next';
import { Suspense } from 'react';
import { getSubjectByCode } from '@/lib/subjectMapping';
import { subjectStaticParams } from '@/lib/subjectParams';

interface QuizPageProps {
  params: {
    subject: string;
  };
}

// Prerender every subject at build time; unknown codes get the static 404 instead of a server render.
export const dynamicParams = false;
export const generateStaticParams = subjectStaticParams;

export function generateMetadata({ params }: QuizPageProps): Metadata {
  return {
    title: getSubjectByCode(params.subject)?.name ?? params.subject.toUpperCase(),
  };
}

export default function QuizPage({ params }: QuizPageProps) {
  // `?exam=`, `?bank=` and `?review=` are read on the client (QuizRoute), which keeps this page static.
  return (
    <Suspense>
      <QuizRoute subjectCode={params.subject} />
    </Suspense>
  );
}
