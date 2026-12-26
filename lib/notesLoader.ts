/**
 * Utility to load markdown notes for a subject
 */

export async function loadNotes(subjectCode: string): Promise<string | null> {
  try {
    const response = await fetch(`/data/Subjects/${subjectCode}/NOTES.md`);

    if (!response.ok) {
      if (response.status === 404) {
        console.warn(`Notes file not found for subject: ${subjectCode}`);
        return null;
      }
      throw new Error(`Failed to load notes: ${response.statusText}`);
    }

    const markdown = await response.text();
    return markdown;
  } catch (error) {
    console.error(`Error loading notes for ${subjectCode}:`, error);
    return null;
  }
}

/** `SHORT_NOTES.md`, or the previous version kept as `SHORT_NOTES_OLD.md`. */
export async function loadShortNotes(subjectCode: string, file: 'SHORT_NOTES.md' | 'SHORT_NOTES_OLD.md' = 'SHORT_NOTES.md'): Promise<string | null> {
  try {
    const response = await fetch(`/data/Subjects/${subjectCode}/${file}`);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`Failed to load short notes: ${response.statusText}`);
    }

    const markdown = await response.text();
    return markdown;
  } catch (error) {
    console.error(`Error loading short notes for ${subjectCode}:`, error);
    return null;
  }
}
