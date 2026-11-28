import type { ProgramColumn, ProgramPillar } from "@/content/program";
import {
  ACCENT_STYLES,
  CtaLink,
  PROGRAM_CONTAINER,
  PROGRAM_TEXT_STYLES,
  WaveDivider,
} from "./ProgramDecorations";
import { ProgramFloatReveal } from "./ProgramFloatReveal";

const BULLET_ITEM_CLASS = `relative pl-6 font-[Averia_Libre,serif] text-lg font-bold leading-relaxed sm:text-xl md:text-[1.35rem] ${PROGRAM_TEXT_STYLES.body} before:absolute before:left-0 before:font-bold before:content-['•']`;

const SUBHEADING_CLASS =
  "font-[Pagkaki,serif] text-2xl uppercase tracking-[0.04em] sm:text-3xl md:text-[2rem]";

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
      {lines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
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
            {column.heading}
          </span>
        ) : (
          column.heading
        )}
      </h3>
      <ul className="mt-5 grid grid-cols-1 gap-4 md:mt-6 md:grid-cols-3 md:gap-8">
        {column.items.map((item) => (
          <li key={item} className={BULLET_ITEM_CLASS}>
            {item}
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
              <p className={`mt-6 max-w-xl md:ml-16 ${bodyTextClass}`}>
                {pillar.desc}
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
                  {pillar.subtitle}
                </span>
              </p>
            ) : null}
            <p className={`mt-4 max-w-xl md:ml-14 ${bodyTextClass}`}>
              {pillar.desc}
            </p>
          </ProgramFloatReveal>
          <ProgramFloatReveal delayMs={110} className="mt-14 md:mt-20">
            {primaryColumn ? (
              <div className="md:px-6">
                <h3
                  className={`${SUBHEADING_CLASS} text-center md:pl-28 ${subHeadingClass}`}
                >
                  {primaryColumn.heading}
                </h3>
                <ul className="mt-6 grid grid-cols-1 gap-4 md:mt-8 md:grid-cols-3 md:gap-8">
                  {primaryColumn.items.map((item) => (
                    <li key={item} className={BULLET_ITEM_CLASS}>
                      {item}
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
              <p className={`mx-auto max-w-4xl text-center ${bodyTextClass}`}>
                {pillar.desc}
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
                      {column.heading}
                    </span>
                  </h3>
                  <ul className="mt-6 space-y-5 md:mt-7 md:space-y-6">
                    {column.items.map((item) => (
                      <li key={item} className={BULLET_ITEM_CLASS}>
                        {item}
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
              <p className={`max-w-2xl md:ml-24 ${bodyTextClass}`}>
                {pillar.desc}
              </p>
            </ProgramFloatReveal>
            <ProgramFloatReveal delayMs={110} className="mt-14 md:mt-20">
              {primaryColumn ? (
                <div>
                  <h3 className={`${SUBHEADING_CLASS} ${subHeadingClass}`}>
                    {primaryColumn.heading}
                  </h3>
                  <ul className="mt-7 grid grid-cols-1 gap-4 md:mt-10 md:grid-cols-3 md:gap-8">
                    {primaryColumn.items.map((item) => (
                      <li key={item} className={BULLET_ITEM_CLASS}>
                        {item}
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
