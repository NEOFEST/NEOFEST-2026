import { programClosing } from "@/content/program";
import { SkyFloatCopy, SkyFloatTitle } from "@/components/SkyFloatText";
import {
  ACCENT_STYLES,
  CtaLink,
  PROGRAM_CONTAINER,
  PROGRAM_TEXT_STYLES,
} from "./ProgramDecorations";
import { ProgramFloatReveal } from "./ProgramFloatReveal";

export function ProgramClosing() {
  return (
    <section
      aria-labelledby="program-closing-heading"
      className="pb-20 pt-24 text-center md:pb-28 md:pt-36"
    >
      <div className={PROGRAM_CONTAINER}>
        <ProgramFloatReveal distancePx={56}>
          <h2
            id="program-closing-heading"
            className={`font-[Pagkaki,serif] text-4xl uppercase leading-[1.08] sm:text-5xl md:text-[4.25rem] ${ACCENT_STYLES.navy.text}`}
          >
            <SkyFloatTitle text={programClosing.titleLines.join("\n")} />
          </h2>

          <p
            className={`sky-dew-surface sky-dew-surface--card mx-auto mt-6 max-w-3xl px-7 py-4 font-[Averia_Libre,serif] text-base font-bold leading-relaxed sm:text-lg md:text-xl ${PROGRAM_TEXT_STYLES.body}`}
          >
            <SkyFloatCopy text={programClosing.desc} dewAccents />
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-12 md:mt-16 md:gap-28 lg:gap-36">
            <span
              data-logo-perch="closing-register"
              data-logo-perch-group="closing"
              className="inline-block"
            >
              <CtaLink
                href={programClosing.primaryCta.href}
                label={programClosing.primaryCta.label}
                accent="orange"
                underline
                className="items-center"
              />
            </span>
            <span
              data-logo-perch="closing-pillars"
              data-logo-perch-group="closing"
              className="inline-block"
            >
              <CtaLink
                href={programClosing.secondaryCta.href}
                label={programClosing.secondaryCta.label}
                accent="navy"
                underline
                className="items-center"
              />
            </span>
          </div>
        </ProgramFloatReveal>
      </div>
    </section>
  );
}
