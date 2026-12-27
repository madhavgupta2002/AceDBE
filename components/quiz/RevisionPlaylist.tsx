/** Group inside the Lecture Playlists section with our own revision videos: the whole playlist, plus one card per module. Renders nothing if the subject has none. */
import React from 'react';
import { ExternalLink, MonitorPlay, Play } from 'lucide-react';
import { getRevisionPlaylist } from '@/lib/revisionPlaylists';

export default function RevisionPlaylist({ subjectCode }: { subjectCode: string }) {
  const playlist = getRevisionPlaylist(subjectCode);
  if (!playlist) return null;
  const { playlistId, videos } = playlist;
  return (
    <div className="mt-5 pt-4 border-t border-surface-border/60">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h3 className="text-base font-semibold text-white flex items-center gap-2">
          <MonitorPlay className="w-5 h-5 text-emerald-400" aria-hidden />
          Revision Playlist
        </h3>
        <a
          href={`https://www.youtube.com/playlist?list=${playlistId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          Open full playlist
          <ExternalLink className="w-4 h-4" aria-hidden />
        </a>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
        {videos.map((id, i) => (
          <a
            key={id}
            href={`https://www.youtube.com/watch?v=${id}&list=${playlistId}`}
            target="_blank"
            rel="noopener noreferrer"
            title={`Watch the Module ${i + 1} revision video on YouTube`}
            className="group block min-w-0 rounded-lg overflow-hidden border border-surface-border hover:border-emerald-500/50 transition-colors"
          >
            <div className="relative aspect-video bg-surface-dark">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`https://i.ytimg.com/vi/${id}/mqdefault.jpg`} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
            </div>
            <div className="flex items-center gap-1.5 px-1.5 sm:px-2.5 py-1.5 bg-surface-light">
              <Play className="w-3.5 h-3.5 shrink-0 text-emerald-400 fill-emerald-400" aria-hidden />
              <span className="text-xs sm:text-sm font-medium text-slate-100 truncate">Module {i + 1}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
