import { SUPPORTER } from "@/data/site";

/** Baris "Didukung oleh ..." — teksnya diatur di src/data/site.ts. */
export function SupportedBy({ className = "" }: { className?: string }) {
  if (!SUPPORTER.name) return null;
  const name = SUPPORTER.url ? (
    <a href={SUPPORTER.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">
      {SUPPORTER.name}
    </a>
  ) : (
    <span className="font-semibold text-primary">{SUPPORTER.name}</span>
  );
  return (
    <p className={`text-sm text-muted ${className}`}>
      {SUPPORTER.label} {name}
    </p>
  );
}
