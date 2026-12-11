import Link from "next/link";

export function ButtonLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-block rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
    >
      {children}
    </Link>
  );
}

export function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white shadow-sm">
      {children}
    </div>
  );
}

export function EmptyState({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">
      {children}
    </div>
  );
}

export function Loading() {
  return <p className="text-sm text-slate-500">Betöltés…</p>;
}

export const th = "px-4 py-3 text-left font-medium text-slate-600";
export const thRight = "px-4 py-3 text-right font-medium text-slate-600";
export const td = "px-4 py-3";
export const tdRight = "px-4 py-3 text-right tabular-nums";
