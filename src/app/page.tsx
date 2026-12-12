"use client";

import MinimalHeader from "@/components/MinimalHeader";
import MinimalHero from "@/components/MinimalHero";
import MinimalServices from "@/components/MinimalServices";
import MinimalPhilosophy from "@/components/MinimalPhilosophy";
import MinimalVoices from "@/components/MinimalVoices";
import MinimalVisit from "@/components/MinimalVisit";
import MinimalFooter from "@/components/MinimalFooter";
import SchemaOrg from "@/components/SchemaOrg";

export default function Home() {
  return (
    <>
      <SchemaOrg />
      <MinimalHeader />

      <main className="grow">
        <MinimalHero />
        <MinimalServices />
        <MinimalPhilosophy />
        <MinimalVoices />
        <MinimalVisit />
      </main>

      <MinimalFooter />
    </>
  );
}
