import NotesPage from '@/components/NotesPage';
import { Metadata } from 'next';
import { Suspense } from 'react';
import { subjectStaticParams } from '@/lib/subjectParams';

interface NotesPageProps {
  params: {
    subject: string;
  };
}

// Prerender every subject's notes page at build time; unknown codes get the static 404.
export const dynamicParams = false;
export const generateStaticParams = subjectStaticParams;

export function generateMetadata({ params }: NotesPageProps): Metadata {
  return {
    title: `${params.subject.toUpperCase()} Notes`,
  };
}

export default function NotesRoute({ params }: NotesPageProps) {
  return (
    <Suspense>
      <NotesPage subjectCode={params.subject} />
    </Suspense>
  );
}
