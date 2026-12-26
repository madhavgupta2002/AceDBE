/** Fetches a subject's video playlists (videos.json) and whether it ships short notes (current or old). */
import { useState, useEffect } from 'react';

export function useSubjectResources(subjectCode: string) {
  const [subjectVideos, setSubjectVideos] = useState<Record<string, string[]>>({});
  const [hasShortNotes, setHasShortNotes] = useState(false);

  useEffect(() => {
    fetch(`/data/Subjects/${subjectCode}/videos.json`)
      .then(res => res.ok ? res.json() : {})
      .then(data => setSubjectVideos(data))
      .catch(() => setSubjectVideos({}));

    const hasFile = (file: string) => fetch(`/data/Subjects/${subjectCode}/${file}`, { method: 'HEAD' }).then(res => res.ok);
    hasFile('SHORT_NOTES.md')
      .then(found => found || hasFile('SHORT_NOTES_OLD.md'))
      .then(setHasShortNotes)
      .catch(() => setHasShortNotes(false));
  }, [subjectCode]);

  // Numbered modules first, then extras like "Interviews" or "Live Session" in file order
  const moduleNumbers = Object.keys(subjectVideos).sort((a, b) => (isNaN(+a) ? Infinity : +a) - (isNaN(+b) ? Infinity : +b));

  return { subjectVideos, moduleNumbers, hasShortNotes };
}
