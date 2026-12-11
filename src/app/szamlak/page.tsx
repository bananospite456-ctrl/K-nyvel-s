import type { Metadata } from "next";
import { ComingSoon, PageHeader } from "@/components/page-header";

export const metadata: Metadata = { title: "Számlák · Könyvelés" };

export default function SzamlakPage() {
  return (
    <>
      <PageHeader
        title="Számlák"
        description="Kiállított és befogadott számlák nyilvántartása."
      />
      <ComingSoon>
        Itt lehet majd számlát felvenni (partner, dátum, nettó összeg, áfakulcs),
        és listázni, keresni a meglévőket.
      </ComingSoon>
    </>
  );
}
