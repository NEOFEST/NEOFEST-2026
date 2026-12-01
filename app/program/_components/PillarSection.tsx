import type { CSSProperties } from "react";
import type { ProgramColumn, ProgramPillar } from "@/content/program";
import { SkyFloatCopy, SkyFloatTitle } from "@/components/SkyFloatText";
import {
  ACCENT_STYLES,
  CtaLink,
  PROGRAM_CONTAINER,
  PROGRAM_TEXT_STYLES,
  WaveDivider,
} from "./ProgramDecorations";
import { ProgramFloatReveal } from "./ProgramFloatReveal";

const BULLET_ITEM_CLASS = `sky-dew-surface sky-float-shadow-copy relative w-fit max-w-full px-5 py-2.5 pl-9 font-[Averia_Libre,serif] text-lg font-bold leading-relaxed sm:text-xl md:text-[1.3rem] ${PROGRAM_TEXT_STYLES.body} before:absolute before:left-4 before:top-2.5 before:font-bold before:content-['•']`;

const SUBHEADING_CLASS =
  "font-[Pagkaki,serif] text-2xl uppercase tracking-[0.04em] sm:text-3xl md:text-[2rem]";

function bulletFloatStyle(index: number): CSSProperties {
  return {
    "--sd-dur": `${5.4 + (index % 3) * 0.7}s`,
    "--sd-delay": `${-(index * 1.15)}s`,
  } as CSSProperties;
}

type PillarSectionProps = {
  pillar: ProgramPillar;
};

function PillarHeading({
  id,
  lines,
  accentClass,
  centered = false,
  className = "",
}: {
  id: string;
  lines: readonly string[];
  accentClass: string;
  centered?: boolean;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={`font-[Pagkaki,serif] text-4xl uppercase leading-[1.08] sm:text-5xl md:text-[3.5rem] ${accentClass} ${
        centered ? "text-center" : ""
      } ${className}`.trim()}
    >
      <SkyFloatTitle text={lines.join("\n")} />
    </h2>
  );
}

function SingleColumnGrid({
  column,
  subHeadingClass,
  centeredHeading = false,
  headingPerchId,
}: {
  column: ProgramColumn;
  subHeadingClass: string;
  centeredHeading?: boolean;
  headingPerchId?: string;
}) {
  return (
    <div className="mt-8 md:mt-10">
      <h3
        className={`${SUBHEADING_CLASS} ${subHeadingClass} ${
          centeredHeading ? "text-center" : ""
        }`.trim()}
      >
        {headingPerchId ? (
          <span data-logo-perch={headingPerchId} className="inline-block">
            <SkyFloatTitle text={column.heading} startIndex={2} />
          </span>
        ) : (
          <SkyFloatTitle text={column.heading} startIndex={2} />
        )}
      </h3>
      <ul className="mt-5 grid grid-cols-1 gap-4 md:mt-6 md:grid-cols-3 md:gap-8">
        {column.items.map((item, idx) => (
          <li
            key={item}
            className={`${BULLET_ITEM_CLASS} w-full`}
            style={bulletFloatStyle(idx)}
          >
            <SkyFloatCopy text={item} startIndex={idx} withShadow={false} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function PillarCta({
  pillar,
  className = "mt-10 text-center md:mt-12",
}: {
  pillar: ProgramPillar;
  className?: string;
}) {
  return (
    <div className={className}>
      <span data-logo-perch={pillar.id} className="inline-block">
        <CtaLink
          href={pillar.cta.href}
          label={pillar.cta.label}
          accent={pillar.cta.accent ?? pillar.accent}
          underline={pillar.cta.underline}
          className="items-center"
        />
      </span>
    </div>
  );
}

function renderPillarContent(
  pillar: ProgramPillar,
  headingId: string,
  titleAccentClass: string,
  subHeadingClass: string,
) {
  const primaryColumn = pillar.columns[0];
  const bodyTextClass = `font-[Averia_Libre,serif] text-base font-bold leading-relaxed sm:text-lg md:text-xl ${PROGRAM_TEXT_STYLES.body}`;

  switch (pillar.layout) {
    case "left-with-cta-waves":
      return (
        <>
          <div className={PROGRAM_CONTAINER}>
            <ProgramFloatReveal delayMs={0}>
              <PillarHeading
                id={headingId}
                lines={pillar.titleLines}
                accentClass={titleAccentClass}
              />
              <p
                className={`sky-dew-surface sky-dew-surface--card mt-6 max-w-xl px-6 py-4 md:ml-16 ${bodyTextClass}`}
              >
                <SkyFloatCopy text={pillar.desc} dewAccents />
              </p>
            </ProgramFloatReveal>
            {primaryColumn ? (
              <ProgramFloatReveal delayMs={110} className="mt-10 md:mt-16">
                <SingleColumnGrid
                  column={primaryColumn}
                  subHeadingClass={subHeadingClass}
                  headingPerchId={`${pillar.id}-explore`}
                />
              </ProgramFloatReveal>
            ) : null}
          </div>

          <div className="mt-10 md:mt-12">
            <WaveDivider variant="gentle" />
          </div>

          <div className={`${PROGRAM_CONTAINER} py-8 text-center md:py-10`}>
            <ProgramFloatReveal delayMs={110} distancePx={40}>
              <PillarCta pillar={pillar} className="" />
            </ProgramFloatReveal>
          </div>

          <WaveDivider variant="hero" />
        </>
      );

    case "center-subtitle":
      return (
        <div className={PROGRAM_CONTAINER}>
          <ProgramFloatReveal delayMs={0}>
            <PillarHeading
              id={headingId}
              lines={pillar.titleLines}
              accentClass={titleAccentClass}
              className="text-center md:pr-12 md:text-right lg:pr-24"
            />
            {pillar.subtitle ? (
              <p
                className={`mt-10 font-[Pagkaki,serif] text-xl uppercase tracking-[0.04em] sm:text-2xl md:mt-14 md:text-[1.75rem] ${ACCENT_STYLES.orange.text}`}
              >
                <span
                  data-logo-perch={`${pillar.id}-subtitle`}
                  className="inline-block"
                >
                  <SkyFloatTitle text={pillar.subtitle} startIndex={2} />
                </span>
              </p>
            ) : null}
            <p
              className={`sky-dew-surface sky-dew-surface--card mt-4 max-w-xl px-6 py-4 md:ml-14 ${bodyTextClass}`}
            >
              <SkyFloatCopy text={pillar.desc} dewAccents />
            </p>
          </ProgramFloatReveal>
          <ProgramFloatReveal delayMs={110} className="mt-14 md:mt-20">
            {primaryColumn ? (
              <div className="md:px-6">
                <h3
                  className={`${SUBHEADING_CLASS} text-center md:pl-28 ${subHeadingClass}`}
                >
                  <SkyFloatTitle text={primaryColumn.heading} startIndex={3} />
                </h3>
                <ul className="mt-6 grid grid-cols-1 gap-4 md:mt-8 md:grid-cols-3 md:gap-8">
                  {primaryColumn.items.map((item, idx) => (
                    <li
                      key={item}
                      className={`${BULLET_ITEM_CLASS} w-full`}
                      style={bulletFloatStyle(idx)}
                    >
                      <SkyFloatCopy text={item} startIndex={idx} withShadow={false} />
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <PillarCta
              pillar={pillar}
              className="mt-14 text-center md:mt-20"
            />
          </ProgramFloatReveal>
        </div>
      );

    case "center-two-columns":
      return (
        <>
          <div className={PROGRAM_CONTAINER}>
            <ProgramFloatReveal delayMs={0}>
              <PillarHeading
                id={headingId}
                lines={pillar.titleLines}
                accentClass={titleAccentClass}
                centered
                className="md:text-[4rem]"
              />
            </ProgramFloatReveal>
          </div>

          <div className="mt-2 md:mt-3">
            <WaveDivider variant="stage" />
          </div>

          <div className={`${PROGRAM_CONTAINER} relative z-10 mt-2 md:-mt-12`}>
            <ProgramFloatReveal delayMs={0}>
              <p
                className={`sky-dew-surface sky-dew-surface--card mx-auto max-w-4xl px-7 py-4 text-center ${bodyTextClass}`}
              >
                <SkyFloatCopy text={pillar.desc} dewAccents />
              </p>
            </ProgramFloatReveal>

            <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-12 md:mt-14 md:grid-cols-[minmax(0,1fr)_auto] md:gap-x-32 lg:gap-x-48">
              {pillar.columns.map((column, index) => (
                <ProgramFloatReveal key={column.heading} delayMs={index * 110}>
                  <h3 className={`${SUBHEADING_CLASS} ${subHeadingClass}`}>
                    <span
                      data-logo-perch={`${pillar.id}-col-${index}`}
                      data-logo-perch-group={`${pillar.id}-columns`}
                      className="inline-block md:pr-12"
                    >
                      <SkyFloatTitle
                        text={column.heading}
                        startIndex={index * 3}
                      />
                    </span>
                  </h3>
                  <ul className="mt-6 space-y-4 md:mt-7 md:space-y-5">
                    {column.items.map((item, idx) => (
                      <li
                        key={item}
                        className={BULLET_ITEM_CLASS}
                        style={bulletFloatStyle(index * 4 + idx)}
                      >
                        <SkyFloatCopy
                          text={item}
                          startIndex={idx}
                          withShadow={false}
                        />
                      </li>
                    ))}
                  </ul>
                </ProgramFloatReveal>
              ))}
            </div>

            <ProgramFloatReveal delayMs={110} distancePx={40}>
              <PillarCta
                pillar={pillar}
                className="mt-14 text-center md:mt-20"
              />
            </ProgramFloatReveal>
          </div>
        </>
      );

    case "left-after-wave":
      return (
        <>
          <div className={PROGRAM_CONTAINER}>
            <ProgramFloatReveal delayMs={0}>
              <PillarHeading
                id={headingId}
                lines={pillar.titleLines}
                accentClass={titleAccentClass}
                className="md:text-[4rem]"
              />
            </ProgramFloatReveal>
          </div>

          <div className="mt-1 md:mt-2">
            <WaveDivider variant="interactive" className="opacity-45" />
          </div>

          <div className={`${PROGRAM_CONTAINER} relative z-10 mt-2 md:-mt-10`}>
            <ProgramFloatReveal delayMs={0}>
              <p
                className={`sky-dew-surface sky-dew-surface--card max-w-2xl px-6 py-4 md:ml-24 ${bodyTextClass}`}
              >
                <SkyFloatCopy text={pillar.desc} dewAccents />
              </p>
            </ProgramFloatReveal>
            <ProgramFloatReveal delayMs={110} className="mt-14 md:mt-20">
              {primaryColumn ? (
                <div>
                  <h3 className={`${SUBHEADING_CLASS} ${subHeadingClass}`}>
                    <SkyFloatTitle text={primaryColumn.heading} startIndex={2} />
                  </h3>
                  <ul className="mt-7 grid grid-cols-1 gap-4 md:mt-10 md:grid-cols-3 md:gap-8">
                    {primaryColumn.items.map((item, idx) => (
                      <li
                        key={item}
                        className={`${BULLET_ITEM_CLASS} w-full`}
                        style={bulletFloatStyle(idx)}
                      >
                        <SkyFloatCopy
                          text={item}
                          startIndex={idx}
                          withShadow={false}
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              <PillarCta
                pillar={pillar}
                className="mt-16 text-center md:mt-24"
              />
            </ProgramFloatReveal>
          </div>
        </>
      );
  }
}

export function PillarSection({ pillar }: PillarSectionProps) {
  const headingId = `pillar-${pillar.id}-heading`;
  const titleAccentClass = ACCENT_STYLES[pillar.accent].text;
  const subHeadingClass = ACCENT_STYLES[pillar.subHeadingAccent].text;

  const sectionPadding =
    pillar.layout === "left-with-cta-waves"
      ? "pb-2 pt-4 md:pb-4 md:pt-6"
      : pillar.layout === "center-subtitle"
        ? "pb-10 pt-0 md:pb-14 md:pt-2"
        : pillar.layout === "center-two-columns"
          ? "pb-10 pt-20 md:pb-14 md:pt-28"
          : "pb-10 pt-24 md:pb-14 md:pt-36";

  return (
    <section
      id={pillar.id}
      aria-labelledby={headingId}
      className={`scroll-mt-24 ${sectionPadding}`}
    >
      {renderPillarContent(pillar, headingId, titleAccentClass, subHeadingClass)}
    </section>
  );
}
