import type { Metadata } from "next";
import { programPillars } from "@/content/program";
import { PillarSection } from "./_components/PillarSection";
import { ProgramClosing } from "./_components/ProgramClosing";
import { ProgramCloudLogo } from "./_components/ProgramCloudLogo";
import { PROGRAM_TEXT_STYLES } from "./_components/ProgramDecorations";
import { ProgramHero } from "./_components/ProgramHero";
import { ProgramScrollWind } from "./_components/ProgramScrollWind";
import { ProgramSkyAmbient } from "./_components/ProgramSkyAmbient";

export const metadata: Metadata = {
  title: "Program",
  description:
    "Jelajahi empat pilar utama NEOFEST KM ITERA 2026: Pameran Ekosistem Kampus, Pasar Inovasi & Bisnis (IIBFE), Panggung Karya & Perayaan, dan Wahana Interaktif.",
};

export default function Halaman() {
  return (
    <div
      className={`relative left-1/2 -ml-[50vw] -my-8 w-screen overflow-x-clip bg-[#fde299] bg-[url('/images/Bg-halaman.webp')] bg-top bg-no-repeat pb-24 font-[Averia_Libre,serif] ${PROGRAM_TEXT_STYLES.body}`}
      style={{ backgroundSize: "100% 100%" }}
    >
      <ProgramSkyAmbient />
      <ProgramScrollWind />
      <ProgramCloudLogo />
      <div className="relative z-10">
        <ProgramHero />
        {programPillars.map((pillar) => (
          <PillarSection key={pillar.id} pillar={pillar} />
        ))}
        <ProgramClosing />
      </div>
    </div>
  );
}
