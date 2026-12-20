import { Info } from "lucide-react";

export function DemoNotice() {
  return (
    <div className="border-b border-line bg-brand-accent/35">
      <div className="site-container flex min-h-10 items-center gap-2 py-2 text-small text-ink">
        <Info aria-hidden="true" className="size-4 shrink-0" />
        <p>
          Pratinjau konten contoh. Artikel, foto, dan pencapaian di halaman ini
          bukan catatan pribadi nyata.
        </p>
      </div>
    </div>
  );
}
