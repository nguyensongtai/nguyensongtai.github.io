"use client";

/** Opens the browser's print dialog; the print stylesheet lays the page out as one A4 sheet. */
export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-9 items-center rounded-full bg-ink px-4 text-[0.82rem] font-medium text-paper transition-colors hover:bg-accent"
    >
      {label}
    </button>
  );
}
