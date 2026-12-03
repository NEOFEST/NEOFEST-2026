type DewBubbleCardArtProps = {
  slug: string;
  index: number;
};

export function DewBubbleCardArt({ slug, index }: DewBubbleCardArtProps) {
  const gradId = `dew-grad-${slug}`;
  const delaySec = -(index * 0.85);
  return (
    <div
      aria-hidden="true"
      className="registrasi-card-dew pointer-events-none select-none"
      style={{ "--card-phase": `${delaySec}s` } as React.CSSProperties}
    >
      {/* Lapisan gumpalan gelembung embun yang bergoyang & bernapas lembut */}
      <svg
        viewBox="0 0 500 222"
        fill="none"
        className="registrasi-dew-blob-svg"
      >
        <defs>
          <linearGradient
            id={gradId}
            x1="14.7339"
            y1="12.1757"
            x2="157.584"
            y2="349.202"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#FFFEF5" />
            <stop offset="0.55" stopColor="#FFF7DC" />
            <stop offset="1" stopColor="#FFECCB" />
          </linearGradient>
        </defs>

        <g className="registrasi-dew-blob-body">
          <path
            opacity="0.14"
            d="M35 35C79 15 124 31 156 27C217 6 268 29 309 23C364 9 419 23 454 36C487 59 479 81 483 114C490 151 475 181 452 199C405 213 361 206 314 210C264 222 203 213 152 208C95 222 50 208 28 181C9 155 20 129 18 101C12 71 18 52 35 35Z"
            fill="#476F38"
          />
          <path
            d="M34 30C78 10 123 26 155 22C216 1 267 24 308 18C363 4 418 18 453 31C486 54 478 76 482 109C489 146 474 176 451 194C404 208 360 201 313 205C263 217 202 208 151 203C94 217 49 203 27 176C8 150 19 124 17 96C11 66 17 47 34 30Z"
            fill={`url(#${gradId})`}
            fillOpacity="0.68"
            stroke="rgba(255, 255, 255, 0.88)"
            strokeWidth="2.8"
          />
          {/* Pantulan cahaya bawah gelembung embun */}
          <path
            opacity="0.68"
            d="M356 189C396 193 426 186 446 172"
            stroke="rgba(255, 255, 255, 0.62)"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          {/* Kilau permukaan gelembung embun */}
          <path
            className="registrasi-dew-glint"
            opacity="0.86"
            d="M45 48C74.3333 39.3334 100.333 37.3334 123 42"
            stroke="white"
            strokeOpacity="0.72"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <ellipse
            className="registrasi-dew-orb"
            cx="374"
            cy="36"
            rx="24"
            ry="5.8"
            transform="rotate(6 374 36)"
            fill="rgba(255,255,255,0.56)"
          />
          <circle
            className="registrasi-dew-orb registrasi-dew-orb--small"
            cx="152"
            cy="38"
            r="5"
            fill="rgba(255,255,255,0.68)"
          />
          <circle
            className="registrasi-dew-orb registrasi-dew-orb--small"
            cx="94"
            cy="176"
            r="3.8"
            fill="rgba(255,255,255,0.55)"
          />
        </g>
      </svg>

      {/* Lapisan daun & titik embun mengambang di atas gumpalan gelembung */}
      <svg
        viewBox="0 0 500 222"
        fill="none"
        className="registrasi-dew-leaves-svg"
      >
        <g className="registrasi-dew-leaf-bl">
          <path
            d="M27 176C9 150 2 131.333 6 120C32 129.333 47.3333 149 52 179L27 176Z"
            fill="#67944B"
          />
          <path
            d="M27.2026 178.136C19.2524 150.284 52.746 144.301 69.0009 145.062C65.1307 169.392 58.9446 188.451 27.2026 178.136Z"
            fill="#A4BF66"
          />
          <path
            d="M31 174C38 161 50 153 64 148"
            stroke="#59833E"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>

        <g className="registrasi-dew-leaf-tr">
          <path
            d="M435 39C449.667 20.3334 465.333 14.6667 482 22C479.333 44 465.333 55.3334 440 56L435 39Z"
            fill="#7FA64F"
          />
          <path
            d="M439 48C453.667 33.3333 471.833 25.8333 480.5 22.5"
            stroke="#446D3A"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>

        <circle
          className="registrasi-dew-bead"
          cx="467"
          cy="168"
          r="6"
          fill="#FFC20A"
        />
      </svg>
    </div>
  );
}

export function DewBubbleStepArt({ index }: { index: number }) {
  const delaySec = -(index * 0.9);
  return (
    <div
      aria-hidden="true"
      className="registrasi-step-dew-wrap pointer-events-none select-none"
      style={{ "--step-phase": `${delaySec}s` } as React.CSSProperties}
    >
      <svg viewBox="0 0 300 183" fill="none" className="registrasi-step-blob-svg">
        <g className="registrasi-step-blob-body">
          <path
            d="M34 46C44 26.6667 63.6667 19.3333 93 24C118.333 11.3333 140.333 11.3333 159 24C189.667 12 217.667 14.3333 243 31C270.333 33 283.333 49 282 79C292 105.667 287 129 267 149C242.333 163 212.333 165.667 177 157C143 171.667 112 171 84 155C51.3334 164.333 29.6667 157.333 19 134C9.6667 106 14.6667 76.6667 34 46Z"
            fill="#FFF8E1"
            fillOpacity="0.74"
            stroke="rgba(255,255,255,0.68)"
            strokeWidth="2"
          />
          <path
            className="registrasi-dew-glint"
            d="M52 44C74 34 94 33 112 37"
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </g>
      </svg>

      <svg viewBox="0 0 300 183" fill="none" className="registrasi-step-leaves-svg">
        <g className="registrasi-dew-leaf-tr">
          <path
            d="M269 41C277 29.6668 288.333 27.0002 301 33.0002C295.667 49.6668 286.667 58.0002 270 58.0002L269 41Z"
            fill="#6EA354"
          />
        </g>
        <g className="registrasi-dew-leaf-bl">
          <path
            d="M20 137C6 125.667 0.5 115.667 3 107C17.6667 110.333 28 122.333 34 143L20 137Z"
            fill="#7EB25D"
          />
        </g>
      </svg>
    </div>
  );
}

const VINE_TRACK_PATH =
  "M16 27C181.333 20.3333 344.333 21.3333 505 30C665.667 38.6667 845.667 36 1045 22";

const VINE_BLOW_PATH =
  "M-20 30C4 28 10 27.5 16 27C181.333 20.3333 344.333 21.3333 505 30C665.667 38.6667 845.667 36 1045 22C1074 17 1100 6 1124 -4";

const TRAILS_TRACK_PATH = "M19 20C263 9.3334 507.667 10 753 22";

const TRAILS_BLOW_PATH =
  "M-16 22C4 21 12 20.5 19 20C263 9.3334 507.667 10 753 22C782 23 804 17 824 8";

type WindTrackProps = {
  id: string;
  variant: "vine" | "trails";
  phaseOffsetSec?: number;
  className?: string;
  style?: React.CSSProperties;
  dataFigmaNode?: string;
};

export function RegistrasiWindTrack({
  id,
  variant,
  phaseOffsetSec = 0,
  className = "",
  style,
  dataFigmaNode,
}: WindTrackProps) {
  const isVine = variant === "vine";
  const viewBox = isVine ? "0 0 1060 56" : "0 0 770 43";
  const trackPath = isVine ? VINE_TRACK_PATH : TRAILS_TRACK_PATH;
  const blowPath = isVine ? VINE_BLOW_PATH : TRAILS_BLOW_PATH;
  const dur = isVine ? "5.6s" : "4.8s";
  const begin = phaseOffsetSec === 0 ? "0s" : `${phaseOffsetSec}s`;
  const secondBegin = `${(phaseOffsetSec - 2.8).toFixed(2)}s`;

  const renderWindLeaf = (leafBegin: string, scale = 1) => (
    <g opacity="0">
      <animateMotion
        path={blowPath}
        dur={dur}
        begin={leafBegin}
        repeatCount="indefinite"
        calcMode="spline"
        keyPoints="0;1"
        keyTimes="0;1"
        keySplines="0.32 0.08 0.24 1"
      />
      <animate
        attributeName="opacity"
        values="0;1;1;0.96;0;0"
        keyTimes="0;0.05;0.82;0.89;0.95;1"
        dur={dur}
        begin={leafBegin}
        repeatCount="indefinite"
      />
      {/* Pusaran angin kecil tepat di belakang daun */}
      <path
        d="M-40 3 C-28 1 -18 -2 -12 0"
        stroke="rgba(255,255,255,0.9)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M-32 9 C-22 8 -14 6 -8 7"
        stroke="rgba(164,191,102,0.85)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <g transform={`scale(${scale})`}>
        <animateTransform
          attributeName="transform"
          type="rotate"
          values="-7;9;-5;13;2;-7"
          dur="1.4s"
          repeatCount="indefinite"
          additive="sum"
        />
        <path
          d="M-13 8C-6.33 -5.33 2.33 -10 13 -6C9.67 6 1 10.67 -13 8Z"
          fill={isVine ? "#67944B" : "#7FA64F"}
        />
        <path
          d="M-10 6.5C-3 1.5 4 -2 11 -5"
          stroke="#446D3A"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </g>
    </g>
  );

  return (
    <svg
      aria-hidden="true"
      data-wind-track={id}
      data-figma-node={dataFigmaNode}
      viewBox={viewBox}
      fill="none"
      className={`registrasi-wind-track overflow-visible pointer-events-none select-none ${className}`}
      style={style}
    >
      {/* Latar pita putih melengkung sesuai Figma */}
      <path
        d={trackPath}
        stroke="white"
        strokeOpacity={isVine ? 0.82 : 0.72}
        strokeWidth={isVine ? 12 : 11}
        strokeLinecap="round"
      />

      {/* Track garis putus-putus hijau mengalir ke kanan */}
      <path
        d={trackPath}
        stroke="#67944B"
        strokeOpacity="0.86"
        strokeWidth={isVine ? 3.5 : 3}
        strokeLinecap="round"
        strokeDasharray="10 14"
        className="registrasi-wind-track-dashes"
      />

      {/* Hembusan pita angin halus bergerak menyusuri track ke kanan */}
      <path
        d={trackPath}
        stroke="rgba(164, 191, 102, 0.58)"
        strokeWidth={isVine ? 6.5 : 5.5}
        strokeLinecap="round"
        strokeDasharray={isVine ? "140 940" : "110 700"}
        className="registrasi-wind-track-breeze"
        style={{ animationDelay: `${phaseOffsetSec}s` }}
      />

      {/* Daun ditiup angin di sepanjang track menuju kanan lalu menghilang dan berulang lagi */}
      <g className="registrasi-wind-animated">
        {renderWindLeaf(begin, 1)}
        {isVine ? renderWindLeaf(secondBegin, 0.86) : null}
      </g>

      {/* Posisi daun statis saat prefers-reduced-motion: reduce */}
      {isVine ? (
        <path
          d="M1031 23C1037.67 9.66664 1046.33 4.99997 1057 8.99997C1053.67 21 1045 25.6666 1031 23Z"
          fill="#67944B"
          className="registrasi-wind-leaf-static"
        />
      ) : null}
    </svg>
  );
}
