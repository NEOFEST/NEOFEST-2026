import type { Metadata } from "next";
import { agenda } from "@/content/agenda";
import { AgendaHero } from "./_components/AgendaHero";
import { AgendaMoments } from "./_components/AgendaMoments";
import { AgendaRoadmap } from "./_components/AgendaRoadmap";
import { AgendaRundown } from "./_components/AgendaRundown";
import { agendaClass } from "./_components/AgendaShapes";

export const metadata: Metadata = {
  title: "Agenda",
  description:
    "Ikuti rangkaian perjalanan dua pekan NEOFEST KM ITERA 2026: Pekan Acara, Rundown Pekan 1 & 2, dan Momen Penting.",
};

export default function Halaman() {
  return (
    <div
      className={`relative left-1/2 -ml-[50vw] -my-8 w-screen overflow-x-clip bg-[#eef6fb] bg-[url('/images/Bg-Agenda.jpg')] bg-top bg-no-repeat font-[Averia_Libre,serif] text-[#084973] ${agendaClass("agendaCanvas")}`}
    >
      <AgendaHero hero={agenda.hero} />
      <AgendaRoadmap roadmap={agenda.roadmap} />
      <div className={agendaClass("agendaZoneLower")}>
        <AgendaRundown rundown={agenda.rundown} />
        <AgendaMoments moments={agenda.moments} />
      </div>
    </div>
  );
}
