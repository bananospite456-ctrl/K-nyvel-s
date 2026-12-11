import type { Metadata } from "next";
import { ComingSoon, PageHeader } from "@/components/page-header";

export const metadata: Metadata = { title: "Kiadások · Könyvelés" };

export default function KiadasokPage() {
  return (
    <>
      <PageHeader
        title="Kiadások"
        description="Költségek, vásárlások rögzítése kategóriák szerint."
      />
      <ComingSoon>
        Itt lehet majd kiadást rögzíteni (dátum, összeg, kategória, megjegyzés),
        és havi bontásban összesíteni.
      </ComingSoon>
    </>
  );
}
