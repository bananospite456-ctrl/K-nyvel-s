import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { navItems } from "@/components/nav-items";

const descriptions: Record<string, string> = {
  "/szamlak": "Kiállított és befogadott számlák nyilvántartása.",
  "/kiadasok": "Költségek, vásárlások rögzítése kategóriák szerint.",
  "/afa": "Fizetendő és levonható áfa összesítése időszakonként.",
};

export default function Home() {
  return (
    <>
      <PageHeader
        title="Áttekintés"
        description="Üdv! Innen éred el a könyvelés fő részeit."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {navItems
          .filter((item) => item.href !== "/")
          .map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-400"
            >
              <div className="text-2xl" aria-hidden>
                {item.icon}
              </div>
              <h2 className="mt-3 font-semibold">{item.label}</h2>
              <p className="mt-1 text-sm text-slate-600">
                {descriptions[item.href]}
              </p>
            </Link>
          ))}
      </div>
    </>
  );
}
