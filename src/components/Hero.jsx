import { useState, useEffect } from "react";

const WEDDING_DATE = new Date("2026-06-07T00:00:00");

function calcTimeLeft() {
  const diff = WEDDING_DATE - new Date();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const UNITS = ["Days", "Hrs", "Min", "Sec"];

export default function Hero() {
  const [time, setTime] = useState(calcTimeLeft);

  useEffect(() => {
    const id = setInterval(() => setTime(calcTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="home"
      className="relative flex items-start md:items-center justify-center px-4 pt-4 pb-6 md:py-6 min-h-[calc(100svh-48px)] md:min-h-[calc(100vh-64px)] overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[#f8f6f2]" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "url('/floral-bg-cropped.png')",
          backgroundPosition: "bottom center",
          backgroundRepeat: "repeat-x",
          backgroundSize: "auto 60%",
        }}
      />
      {/* Top fade so flowers only show at the bottom */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#f8f6f2] via-[#f8f6f2]/80 to-transparent" />

      {/* Invitation card */}
      <div className="relative z-10 w-full max-w-md md:max-w-lg lg:max-w-xl">
        <div className="bg-white rounded-md shadow-[0_8px_60px_rgba(0,0,0,0.08),0_1px_3px_rgba(0,0,0,0.04)] p-4 md:p-5 lg:p-7">
          <div className="border border-sage/25 rounded-sm px-4 py-5 md:px-6 md:py-5 lg:px-8 lg:py-6 flex flex-col items-center text-center">

            {/* Monogram — smaller to save vertical space */}
            <div className="animate-scale-in">
              <img
                src="/monogram-transparent.png"
                alt="N² monogram with pets and floral wreath — June 7, 2026"
                className="w-36 h-36 md:w-44 md:h-44 lg:w-52 lg:h-52 object-contain mx-auto"
              />
            </div>

            <OrnamentLine variant="sage" />

            {/* Names */}
            <div className="animate-fade-in-up flex flex-col items-center">
              <p className="text-[9px] md:text-[10px] tracking-[0.35em] uppercase text-warm-gray font-sans mb-1.5">
                Together with their families
              </p>
              <h1 className="font-display text-[26px] md:text-[34px] lg:text-[40px] text-charcoal tracking-[0.04em] leading-snug font-medium">
                Nathan
                <span className="font-display italic text-sage mx-2 text-xl md:text-[28px] lg:text-[34px] align-middle font-normal">
                  &amp;
                </span>
                Nicole
              </h1>
              <p className="mt-1 text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-warm-gray font-sans">
                invite you to celebrate their wedding
              </p>
            </div>

            <OrnamentLine variant="pink" />

            {/* Date + Countdown on one line */}
            <div className="opacity-0 animate-fade-in animate-delay-400 flex flex-col items-center gap-2">
              <p className="font-serif text-lg md:text-xl text-sage-dark font-medium">
                June 7, 2026
              </p>
              {time && (
                <div className="flex items-center gap-2 md:gap-3">
                  {UNITS.map((label, i) => {
                    const values = [time.days, time.hours, time.minutes, time.seconds];
                    return (
                      <div key={label} className="flex items-center gap-2 md:gap-3">
                        <div className="flex flex-col items-center min-w-[32px]">
                          <span className="font-serif text-lg md:text-xl text-sage-dark tabular-nums font-light">
                            {String(values[i]).padStart(2, "0")}
                          </span>
                          <span className="text-[7px] tracking-[0.15em] uppercase text-warm-gray">
                            {label}
                          </span>
                        </div>
                        {i < 3 && (
                          <span className="font-serif text-sm text-blush font-light -mt-2.5">:</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <OrnamentLine variant="sage" />

            {/* Location + RSVP tighter together */}
            <div className="opacity-0 animate-fade-in animate-delay-600 flex flex-col items-center gap-3">
              <div className="flex flex-col items-center gap-0.5">
                <div className="flex items-center justify-center gap-1.5 text-warm-gray">
                  <LocationIcon className="w-3 h-3" />
                  <p className="text-[10px] md:text-[11px] tracking-[0.12em]">
                    Spencer&apos;s at the Waterfront
                  </p>
                </div>
              <p className="text-[9px] tracking-[0.2em] uppercase text-warm-gray/60">
                Burlington, Ontario
              </p>
              </div>
              <a
                href="#rsvp"
                className="inline-block px-8 py-2 bg-sage text-white text-[10px] md:text-xs font-medium tracking-[0.2em] uppercase rounded-full hover:bg-sage-dark transition-all duration-300 shadow-md hover:shadow-lg"
              >
                RSVP
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function OrnamentLine({ variant }) {
  const isPink = variant === "pink";
  return (
    <div className="flex items-center gap-3 my-2 w-full max-w-[180px]">
      <span className={`flex-1 h-px ${isPink ? "bg-gradient-to-r from-transparent via-pink/25 to-pink/25" : "bg-gradient-to-r from-transparent via-sage/30 to-sage/30"}`} />
      <Diamond className={`w-1.5 h-1.5 ${isPink ? "text-pink/40" : "text-sage/50"}`} />
      <span className={`flex-1 h-px ${isPink ? "bg-gradient-to-l from-transparent via-pink/25 to-pink/25" : "bg-gradient-to-l from-transparent via-sage/30 to-sage/30"}`} />
    </div>
  );
}

function LocationIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

function Diamond({ className }) {
  return (
    <svg viewBox="0 0 10 10" fill="currentColor" className={className}>
      <path d="M5 0 L10 5 L5 10 L0 5 Z" />
    </svg>
  );
}

function PetPattern() {
  return (
    <svg className="w-full h-full" preserveAspectRatio="none">
      <defs>
        <filter id="wcP">
          <feTurbulence baseFrequency="0.03" numOctaves="3" result="turb" />
          <feDisplacementMap in="SourceGraphic" in2="turb" scale="2.5" />
        </filter>
        <pattern id="petTile" x="0" y="0" width="280" height="260" patternUnits="userSpaceOnUse">
          <g filter="url(#wcP)">

            {/* === ROW 1 === */}

            {/* Dog 1 — sitting happy, top-left */}
            <ellipse cx="45" cy="60" rx="15" ry="17" fill="#dbb882" opacity="0.35" />
            <circle cx="45" cy="40" r="11" fill="#dbb882" opacity="0.4" />
            <ellipse cx="39" cy="35" rx="4.5" ry="6" fill="#c9a66a" opacity="0.3" />
            <ellipse cx="51" cy="35" rx="4.5" ry="6" fill="#c9a66a" opacity="0.3" />
            <circle cx="42" cy="39" r="1.3" fill="#6a5a3a" opacity="0.4" />
            <circle cx="48" cy="39" r="1.3" fill="#6a5a3a" opacity="0.4" />
            <ellipse cx="45" cy="43" rx="1.8" ry="1.1" fill="#4a4a4a" opacity="0.3" />
            <path d="M43 45 Q45 48 47 45" stroke="#6a5a3a" strokeWidth="0.7" fill="none" opacity="0.3" />
            <path d="M60 52 Q68 42 66 33" stroke="#c9a66a" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.25" />

            {/* Cat — lounging, top-center-right */}
            <ellipse cx="160" cy="48" rx="18" ry="9" fill="#8a8a90" opacity="0.3" />
            <circle cx="146" cy="42" r="8" fill="#8a8a90" opacity="0.35" />
            <path d="M140 36 L142 28 L144 35" fill="#7a7a80" opacity="0.28" />
            <path d="M148 35 L150 28 L152 36" fill="#7a7a80" opacity="0.28" />
            <circle cx="143" cy="41" r="1" fill="#c49530" opacity="0.38" />
            <circle cx="149" cy="41" r="1" fill="#c49530" opacity="0.38" />
            <path d="M178 48 Q186 40 183 30" stroke="#8a8a90" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.22" />

            {/* Paw prints trail — diagonal */}
            <g opacity="0.2">
              <ellipse cx="100" cy="22" rx="2" ry="2.5" fill="#c9a66a" />
              <ellipse cx="105" cy="21" rx="2" ry="2.5" fill="#c9a66a" />
              <ellipse cx="98" cy="27" rx="1.7" ry="2.1" fill="#c9a66a" />
              <ellipse cx="107" cy="26" rx="1.7" ry="2.1" fill="#c9a66a" />
              <ellipse cx="102.5" cy="32" rx="3.5" ry="3" fill="#c9a66a" />
            </g>
            <g opacity="0.18">
              <ellipse cx="118" cy="55" rx="2" ry="2.5" fill="#c9a66a" />
              <ellipse cx="123" cy="54" rx="2" ry="2.5" fill="#c9a66a" />
              <ellipse cx="116" cy="60" rx="1.7" ry="2.1" fill="#c9a66a" />
              <ellipse cx="125" cy="59" rx="1.7" ry="2.1" fill="#c9a66a" />
              <ellipse cx="120.5" cy="65" rx="3.5" ry="3" fill="#c9a66a" />
            </g>

            {/* Dog 2 — top-right, lying down */}
            <ellipse cx="235" cy="55" rx="18" ry="10" fill="#b8843e" opacity="0.3" />
            <circle cx="222" cy="48" r="9" fill="#b8843e" opacity="0.35" />
            <ellipse cx="217" cy="44" rx="4" ry="5.5" fill="#a06e2e" opacity="0.25" />
            <ellipse cx="227" cy="44" rx="4" ry="5.5" fill="#a06e2e" opacity="0.25" />
            <circle cx="220" cy="47" r="1.1" fill="#5a4a3a" opacity="0.38" />
            <circle cx="225" cy="47" r="1.1" fill="#5a4a3a" opacity="0.38" />
            <ellipse cx="222.5" cy="50" rx="1.5" ry="1" fill="#4a4a4a" opacity="0.28" />
            <ellipse cx="223" cy="52" rx="2" ry="2.5" fill="#d4a0a0" opacity="0.25" />

            {/* === ROW 2 === */}

            {/* Cat sitting — center-left */}
            <ellipse cx="30" cy="155" rx="10" ry="12" fill="#8a8a90" opacity="0.3" />
            <circle cx="30" cy="140" r="8" fill="#8a8a90" opacity="0.35" />
            <path d="M25 134 L27 126 L29 133" fill="#7a7a80" opacity="0.28" />
            <path d="M31 133 L33 126 L35 134" fill="#7a7a80" opacity="0.28" />
            <circle cx="28" cy="139" r="0.9" fill="#c49530" opacity="0.35" />
            <circle cx="32" cy="139" r="0.9" fill="#c49530" opacity="0.35" />
            <path d="M30 145 Q30 150 30 155" stroke="#7a7a80" strokeWidth="0.5" fill="none" opacity="0.15" />

            {/* Dog 3 — playful bow pose, center */}
            <ellipse cx="140" cy="150" rx="16" ry="10" fill="#dbb882" opacity="0.32" />
            <circle cx="128" cy="142" r="9" fill="#dbb882" opacity="0.38" />
            <ellipse cx="123" cy="138" rx="4" ry="5.5" fill="#c9a66a" opacity="0.28" />
            <ellipse cx="133" cy="138" rx="4" ry="5.5" fill="#c9a66a" opacity="0.28" />
            <circle cx="126" cy="141" r="1.1" fill="#6a5a3a" opacity="0.38" />
            <circle cx="131" cy="141" r="1.1" fill="#6a5a3a" opacity="0.38" />
            <ellipse cx="128.5" cy="144" rx="1.5" ry="1" fill="#4a4a4a" opacity="0.28" />
            <path d="M127 146 Q128.5 149 130 146" stroke="#6a5a3a" strokeWidth="0.7" fill="none" opacity="0.28" />
            {/* Front legs stretched */}
            <line x1="132" y1="152" x2="122" y2="162" stroke="#c9a66a" strokeWidth="2" opacity="0.2" strokeLinecap="round" />
            <line x1="134" y1="153" x2="126" y2="163" stroke="#c9a66a" strokeWidth="2" opacity="0.2" strokeLinecap="round" />
            {/* Tail up */}
            <path d="M156 145 Q164 135 160 125" stroke="#c9a66a" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.22" />

            {/* Cat paw prints */}
            <g opacity="0.2">
              <ellipse cx="75" cy="115" rx="1.5" ry="2" fill="#8a8a90" />
              <ellipse cx="80" cy="114" rx="1.5" ry="2" fill="#8a8a90" />
              <ellipse cx="73" cy="120" rx="1.3" ry="1.7" fill="#8a8a90" />
              <ellipse cx="82" cy="119" rx="1.3" ry="1.7" fill="#8a8a90" />
              <ellipse cx="77.5" cy="125" rx="3" ry="2.5" fill="#8a8a90" />
            </g>

            {/* Dog 4 — darker golden, sitting, right side */}
            <ellipse cx="240" cy="160" rx="14" ry="16" fill="#b8843e" opacity="0.32" />
            <circle cx="240" cy="142" r="10" fill="#b8843e" opacity="0.36" />
            <ellipse cx="235" cy="137" rx="4" ry="5.5" fill="#a06e2e" opacity="0.26" />
            <ellipse cx="245" cy="137" rx="4" ry="5.5" fill="#a06e2e" opacity="0.26" />
            <circle cx="237" cy="141" r="1.2" fill="#5a4a3a" opacity="0.36" />
            <circle cx="243" cy="141" r="1.2" fill="#5a4a3a" opacity="0.36" />
            <ellipse cx="240" cy="145" rx="1.5" ry="1" fill="#4a4a4a" opacity="0.26" />

            {/* === ROW 3 === */}

            {/* Cat stretching — bottom-center */}
            <ellipse cx="185" cy="225" rx="20" ry="8" fill="#8a8a90" opacity="0.25" />
            <circle cx="170" cy="220" r="7" fill="#8a8a90" opacity="0.3" />
            <path d="M165 215 L167 208 L169 214" fill="#7a7a80" opacity="0.24" />
            <path d="M171 214 L173 208 L175 215" fill="#7a7a80" opacity="0.24" />
            <circle cx="168" cy="219" r="0.8" fill="#c49530" opacity="0.3" />
            <circle cx="173" cy="219" r="0.8" fill="#c49530" opacity="0.3" />
            <path d="M205 225 Q212 218 210 210" stroke="#8a8a90" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.2" />

            {/* Dog paw prints — bottom-left */}
            <g opacity="0.22">
              <ellipse cx="55" cy="210" rx="2" ry="2.5" fill="#dbb882" />
              <ellipse cx="60" cy="209" rx="2" ry="2.5" fill="#dbb882" />
              <ellipse cx="53" cy="215" rx="1.7" ry="2.1" fill="#dbb882" />
              <ellipse cx="62" cy="214" rx="1.7" ry="2.1" fill="#dbb882" />
              <ellipse cx="57.5" cy="220" rx="3.5" ry="3" fill="#dbb882" />
            </g>
            <g opacity="0.18">
              <ellipse cx="70" cy="238" rx="2" ry="2.5" fill="#dbb882" />
              <ellipse cx="75" cy="237" rx="2" ry="2.5" fill="#dbb882" />
              <ellipse cx="68" cy="243" rx="1.7" ry="2.1" fill="#dbb882" />
              <ellipse cx="77" cy="242" rx="1.7" ry="2.1" fill="#dbb882" />
              <ellipse cx="72.5" cy="248" rx="3.5" ry="3" fill="#dbb882" />
            </g>

            {/* Dog 5 — light golden, bottom-left area */}
            <ellipse cx="10" cy="235" rx="13" ry="11" fill="#dbb882" opacity="0.28" />
            <circle cx="10" cy="222" r="8" fill="#dbb882" opacity="0.32" />
            <ellipse cx="6" cy="218" rx="3.5" ry="5" fill="#c9a66a" opacity="0.22" />
            <ellipse cx="14" cy="218" rx="3.5" ry="5" fill="#c9a66a" opacity="0.22" />
            <circle cx="8" cy="221" r="1" fill="#6a5a3a" opacity="0.32" />
            <circle cx="13" cy="221" r="1" fill="#6a5a3a" opacity="0.32" />

            {/* Little hearts */}
            <path d="M95 185 Q95 181 98 181 Q101 181 101 185 Q101 189 95 193 Q89 189 89 185 Q89 181 92 181 Q95 181 95 185Z" fill="#d4a0ac" opacity="0.18" />
            <path d="M210 100 Q210 97 212 97 Q214 97 214 100 Q214 103 210 106 Q206 103 206 100 Q206 97 208 97 Q210 97 210 100Z" fill="#d4a0ac" opacity="0.15" />

            {/* Leaf accents */}
            <path d="M270 90 Q274 83 278 90 Q274 96 270 90Z" fill="#9bb89a" opacity="0.15" />
            <path d="M5 100 Q9 93 13 100 Q9 106 5 100Z" fill="#9bb89a" opacity="0.13" />
            <path d="M195 170 Q199 163 203 170 Q199 176 195 170Z" fill="#9bb89a" opacity="0.12" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#petTile)" />
    </svg>
  );
}

