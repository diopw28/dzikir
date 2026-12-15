import type { ReactNode } from "react";
import type { SourceKind } from "@/data/dzikir";
import { SourceBadge } from "./ui";

/** Kartu bacaan (teks Arab, latin, terjemahan, sumber). Dipakai Pustaka Zikir & Doa Harian. */
export function ReadingCard({
  id,
  title,
  arabic,
  latin,
  translation,
  kind,
  source,
  note,
  meta,
  action,
}: {
  id: string;
  title: string;
  arabic: string;
  latin: string;
  translation: string;
  kind: SourceKind;
  source: string;
  note?: string;
  meta?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <article id={id} className="scroll-mt-20 rounded-2xl border border-line bg-white p-5">
      <header className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="font-semibold text-ink">{title}</h2>
          {meta && <div className="mt-0.5 text-sm text-muted">{meta}</div>}
        </div>
        {action}
      </header>
      <p className="arabic mt-4 text-right text-ink" lang="ar">
        {arabic}
      </p>
      <p className="latin-text mt-3 italic leading-relaxed text-primary">{latin}</p>
      <p className="translation-text mt-2 leading-relaxed">{translation}</p>
      {note && <p className="mt-3 rounded-xl bg-mint px-3 py-2 text-sm text-ink">{note}</p>}
      <SourceBadge kind={kind} source={source} />
    </article>
  );
}
