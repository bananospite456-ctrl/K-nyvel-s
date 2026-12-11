import type { Metadata } from "next";
import { ComingSoon, PageHeader } from "@/components/page-header";

export const metadata: Metadata = { title: "Áfa · Könyvelés" };

export default function AfaPage() {
  return (
    <>
      <PageHeader
        title="Áfa"
        description="Fizetendő és levonható áfa összesítése időszakonként."
      />
      <ComingSoon>
        Itt jelenik majd meg a számlákból és kiadásokból számolt áfa
        (27%, 18%, 5%) havi vagy negyedéves bontásban.
      </ComingSoon>
    </>
  );
}
