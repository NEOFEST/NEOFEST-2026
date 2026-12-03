import { Fragment } from "react";
import "./sky-float.css";

type SkyFloatTitleProps = {
  text: string;
  startIndex?: number;
  className?: string;
  withShadow?: boolean;
};

/**
 * Merender judul huruf demi huruf yang melayang lembut di langit dengan shadow terangkat
 * sambil menjaga teks tunggal utuh di `.sr-only` untuk pembaca layar dan SEO.
 */
export function SkyFloatTitle({
  text,
  startIndex = 0,
  className = "",
  withShadow = true,
}: SkyFloatTitleProps) {
  const lines = text.split("\n");
  let runningIdx = startIndex;

  return (
    <>
      <span className="sr-only">{text.replace(/\n/g, " ")}</span>
      <span
        aria-hidden="true"
        className={`sky-float-phrase ${withShadow ? "sky-float-shadow-display" : ""} ${className}`.trim()}
      >
        {lines.map((line, lIdx) => {
          const words = line.trim().split(/\s+/).filter(Boolean);
          return (
            <Fragment key={`l-${lIdx}`}>
              {lIdx > 0 ? <br /> : null}
              {words.map((word, wIdx) => (
                <Fragment key={`w-${lIdx}-${wIdx}`}>
                  {wIdx > 0 ? " " : null}
                  <span className="sky-float-word">
                    {Array.from(word).map((ch, cIdx) => {
                      const idx = runningIdx++;
                      return (
                        <span
                          key={`c-${idx}-${cIdx}`}
                          className="sky-float-glyph"
                          style={{ "--sfi": idx } as React.CSSProperties}
                        >
                          {ch}
                        </span>
                      );
                    })}
                  </span>
                </Fragment>
              ))}
            </Fragment>
          );
        })}
      </span>
    </>
  );
}

type SkyFloatCopyProps = {
  text: string;
  startIndex?: number;
  className?: string;
  withShadow?: boolean;
  dewAccents?: boolean;
};

/**
 * Efek gelembung embun bergelembung halus dan aksen daun lembut pada wadah teks langit.
 */
export function SkyDewAccents() {
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 400 100"
        preserveAspectRatio="none"
        fill="none"
        className="sky-dew-bubble-bg"
      >
        <path
          d="M24 22 C44 6 76 11 106 16 C138 2 184 4 214 15 C246 3 288 6 318 17 C348 9 376 14 388 30 C399 44 397 65 384 77 C366 91 334 89 306 83 C274 96 230 94 198 83 C166 95 124 94 94 82 C64 90 34 85 18 72 C4 59 7 36 24 22 Z"
          fill="rgba(255, 254, 245, 0.36)"
          stroke="rgba(255, 255, 255, 0.46)"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M42 23 C82 14 128 15 162 20"
          stroke="rgba(255, 255, 255, 0.64)"
          strokeWidth="2.2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M262 78 C302 82 340 79 366 71"
          stroke="rgba(255, 255, 255, 0.44)"
          strokeWidth="1.6"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 28 24"
        fill="none"
        className="sky-dew-accent-leaf sky-dew-accent-leaf--tr h-4 w-5"
      >
        <path d="M3 19C9 7 18 3 26 6C22 17 13 21 3 19Z" fill="#7FA64F" fillOpacity="0.88" />
        <path
          d="M5 17C12 11 18 8 24 6.5"
          stroke="#446D3A"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 28 24"
        fill="none"
        className="sky-dew-accent-leaf sky-dew-accent-leaf--bl h-3.5 w-4"
      >
        <path d="M25 18C19 6 10 2 2 6C6 17 15 21 25 18Z" fill="#67944B" fillOpacity="0.85" />
        <path
          d="M23 16.5C16 10.5 10 7.5 4 6.5"
          stroke="#3F6735"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <span aria-hidden="true" className="sky-dew-accent-bead sky-dew-accent-bead--1" />
      <span aria-hidden="true" className="sky-dew-accent-bead sky-dew-accent-bead--2" />
      <span aria-hidden="true" className="sky-dew-accent-bead sky-dew-accent-bead--3" />
    </>
  );
}

/**
 * Merender subjudul, caption, atau deskripsi per frasa/kata yang mengambang bergantian di langit.
 */
export function SkyFloatCopy({
  text,
  startIndex = 0,
  className = "",
  withShadow = true,
  dewAccents = false,
}: SkyFloatCopyProps) {
  const lines = text.split("\n");
  let tokenIdx = startIndex;

  return (
    <>
      {dewAccents ? <SkyDewAccents /> : null}
      <span className="sr-only">{text.replace(/\n/g, " ")}</span>
      <span
        aria-hidden="true"
        className={`sky-float-phrase ${withShadow ? "sky-float-shadow-copy" : ""} ${className}`.trim()}
      >
        {lines.map((line, lIdx) => {
          const words = line.trim().split(/\s+/).filter(Boolean);
          return (
            <Fragment key={`cl-${lIdx}`}>
              {lIdx > 0 ? <br /> : null}
              {words.map((word, wIdx) => {
                const idx = tokenIdx++;
                return (
                  <Fragment key={`cw-${lIdx}-${wIdx}`}>
                    {wIdx > 0 ? " " : null}
                    <span
                      className="sky-float-token"
                      style={{ "--sfi": idx } as React.CSSProperties}
                    >
                      {word}
                    </span>
                  </Fragment>
                );
              })}
            </Fragment>
          );
        })}
      </span>
    </>
  );
}
