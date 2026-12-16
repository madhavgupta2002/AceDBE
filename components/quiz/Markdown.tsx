/** ReactMarkdown preconfigured with GFM tables, line breaks and KaTeX math, shared by the quiz, review and passage views. */
import React from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkBreaks from 'remark-breaks';
import rehypeKatex from 'rehype-katex';

// remark-breaks: bank text uses single newlines as line breaks (e.g. step-by-step explanations).
const REMARK = [remarkGfm, remarkMath, remarkBreaks];
const REHYPE = [rehypeKatex];

// Question figures (`![Figure](file.png)` in the bank JSON, resolved to a site path by the question loader).
const DEFAULT_COMPONENTS: Components = {
  img: ({ src, alt }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={typeof src === 'string' ? src : undefined}
      alt={alt || 'Question figure'}
      loading="lazy"
      className="block my-4 mx-auto max-w-full rounded-lg border border-surface-border/60 bg-white"
    />
  ),
  // GFM tables in question text: bordered cells with padding, scrolling sideways on narrow screens.
  table: ({ children }) => (
    <div className="my-4 w-fit max-w-full overflow-x-auto rounded-lg border border-slate-700/70">
      <table className="border-collapse text-[0.9em] leading-snug">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-slate-800/80">{children}</thead>,
  tr: ({ children }) => <tr className="border-b border-slate-700/70 last:border-b-0 even:bg-slate-900/40">{children}</tr>,
  th: ({ children, style }) => (
    <th style={style} className="px-3 sm:px-4 py-2 text-left font-semibold text-slate-100 whitespace-nowrap border-r border-slate-700/70 last:border-r-0">
      {children}
    </th>
  ),
  td: ({ children, style }) => (
    <td style={style} className="px-3 sm:px-4 py-2 text-slate-200 tabular-nums border-r border-slate-700/70 last:border-r-0">
      {children}
    </td>
  ),
};

export default function Markdown({ children, components }: { children: string; components?: Components }) {
  return (
    <ReactMarkdown remarkPlugins={REMARK} rehypePlugins={REHYPE} components={{ ...DEFAULT_COMPONENTS, ...components }}>
      {children}
    </ReactMarkdown>
  );
}

/** Renders markdown paragraphs inline, for option text that sits next to a label. */
export const inlineParagraphs: Components = {
  p: ({ children }) => <span className="inline">{children}</span>,
};
