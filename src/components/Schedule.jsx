const TIMELINE = [
  {
    time: "5:00 PM",
    title: "Guest Arrival",
    description: "Arrive and find your seats. Enjoy the waterfront views!",
    illustration: "arrival",
  },
  {
    time: "5:30 PM",
    title: "Ceremony",
    description: "The ceremony begins — tissues recommended.",
    illustration: "ceremony",
  },
  {
    time: "6:00 PM",
    title: "Cocktail Hour",
    description: "Cocktails, canapés, and mingling on the patio.",
    illustration: "cocktail",
  },
  {
    time: "7:30 PM",
    title: "First Course",
    description: "Dinner is served — sit back and enjoy!",
    illustration: "dinner",
  },
];

export default function Schedule() {
  return (
    <section id="schedule" className="py-20 px-6 bg-green-lighter/30">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-sm tracking-[0.3em] uppercase text-warm-gray mb-3">
          Day Of
        </p>
        <h2 className="font-serif text-4xl md:text-5xl font-light text-charcoal mb-4">
          Schedule
        </h2>
        <p className="text-sm text-warm-gray mb-14 max-w-md mx-auto">
          Here&apos;s what to expect on our big day. Please arrive on time so you don&apos;t miss a thing!
        </p>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-sage/30 via-rose/30 to-sage/30 md:-translate-x-px" />

          <div className="space-y-14">
            {TIMELINE.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={item.time}
                  className={`relative flex items-start gap-4 md:gap-0 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-6 md:left-1/2 w-3 h-3 rounded-full bg-white border-2 border-sage shadow-sm -translate-x-1.5 mt-1 z-10" />

                  {/* Content side */}
                  <div className={`ml-14 md:ml-0 md:w-1/2 ${isLeft ? "md:pr-12 md:text-right" : "md:pl-12 md:text-left"}`}>
                    <span className="inline-block text-xs tracking-[0.2em] uppercase text-pink-dark font-medium bg-pink-lighter px-3 py-1 rounded-full mb-2">
                      {item.time}
                    </span>
                    <h3 className="font-serif text-xl text-charcoal">{item.title}</h3>
                    <p className="text-sm text-warm-gray mt-1">{item.description}</p>
                  </div>

                  {/* Illustration side (hidden on mobile) */}
                  <div className={`hidden md:flex md:w-1/2 ${isLeft ? "md:pl-12 justify-start" : "md:pr-12 justify-end"}`}>
                    <PetIllustration type={item.illustration} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-14 text-center">
          <p className="text-xs tracking-wider uppercase text-warm-gray">
            Dress Code: <span className="text-charcoal font-medium">Semi-Formal / Cocktail Attire</span>
          </p>
          <div className="flex items-center justify-center gap-3 mt-3">
            <CatInDress />
            <DogInSuit />
          </div>
        </div>
      </div>
    </section>
  );
}

function PetIllustration({ type }) {
  switch (type) {
    case "arrival":
      return <ArrivalScene />;
    case "ceremony":
      return <CeremonyScene />;
    case "cocktail":
      return <CocktailScene />;
    case "dinner":
      return <DinnerScene />;
    default:
      return null;
  }
}

function ArrivalScene() {
  return (
    <svg viewBox="0 0 160 100" className="w-36 h-24 opacity-70">
      <defs>
        <filter id="wc1" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence baseFrequency="0.04" numOctaves="4" result="turb" />
          <feDisplacementMap in="SourceGraphic" in2="turb" scale="3" />
        </filter>
      </defs>
      {/* Two dogs wagging tails, greeting */}
      <g filter="url(#wc1)">
        {/* Dog 1 - lighter golden */}
        <ellipse cx="50" cy="65" rx="18" ry="14" fill="#dbb882" opacity="0.7" />
        <circle cx="42" cy="48" r="11" fill="#dbb882" opacity="0.75" />
        <ellipse cx="36" cy="42" rx="5" ry="7" fill="#c9a66a" opacity="0.5" />
        <ellipse cx="48" cy="42" rx="5" ry="7" fill="#c9a66a" opacity="0.5" />
        <circle cx="39" cy="47" r="1.5" fill="#5a4a3a" />
        <circle cx="45" cy="47" r="1.5" fill="#5a4a3a" />
        <ellipse cx="42" cy="51" rx="2" ry="1.2" fill="#3a3a3a" />
        {/* Wagging tail */}
        <path d="M68 58 Q78 45 75 38" stroke="#c9a66a" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
        {/* Dog 2 - darker golden */}
        <ellipse cx="110" cy="65" rx="18" ry="14" fill="#b8843e" opacity="0.65" />
        <circle cx="118" cy="48" r="11" fill="#b8843e" opacity="0.7" />
        <ellipse cx="112" cy="42" rx="5" ry="7" fill="#a06e2e" opacity="0.5" />
        <ellipse cx="124" cy="42" rx="5" ry="7" fill="#a06e2e" opacity="0.5" />
        <circle cx="115" cy="47" r="1.5" fill="#5a4a3a" />
        <circle cx="121" cy="47" r="1.5" fill="#5a4a3a" />
        <ellipse cx="118" cy="51" rx="2" ry="1.2" fill="#3a3a3a" />
        {/* Wagging tail */}
        <path d="M92 58 Q82 45 85 38" stroke="#a06e2e" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.6" />
        {/* Little hearts */}
        <path d="M75 30 Q75 26 78 26 Q81 26 81 30 Q81 34 75 38 Q69 34 69 30 Q69 26 72 26 Q75 26 75 30Z" fill="#d4a0ac" opacity="0.4" />
        <path d="M85 22 Q85 19 87 19 Q89 19 89 22 Q89 25 85 28 Q81 25 81 22 Q81 19 83 19 Q85 19 85 22Z" fill="#d4a0ac" opacity="0.3" />
      </g>
      {/* Ground line */}
      <path d="M20 82 Q50 78 80 82 Q110 86 140 82" stroke="#9bb89a" strokeWidth="1" fill="none" opacity="0.3" />
    </svg>
  );
}

function CeremonyScene() {
  return (
    <svg viewBox="0 0 160 100" className="w-36 h-24 opacity-70">
      <defs>
        <filter id="wc2" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence baseFrequency="0.04" numOctaves="4" result="turb" />
          <feDisplacementMap in="SourceGraphic" in2="turb" scale="3" />
        </filter>
      </defs>
      <g filter="url(#wc2)">
        {/* Dog sitting nicely - left */}
        <ellipse cx="35" cy="68" rx="14" ry="16" fill="#dbb882" opacity="0.65" />
        <circle cx="35" cy="48" r="10" fill="#dbb882" opacity="0.7" />
        <ellipse cx="30" cy="43" rx="4" ry="6" fill="#c9a66a" opacity="0.5" />
        <ellipse cx="40" cy="43" rx="4" ry="6" fill="#c9a66a" opacity="0.5" />
        <circle cx="32" cy="47" r="1.3" fill="#5a4a3a" />
        <circle cx="38" cy="47" r="1.3" fill="#5a4a3a" />
        {/* Cat in the middle - sitting regally */}
        <ellipse cx="80" cy="70" rx="10" ry="13" fill="#8a8a90" opacity="0.6" />
        <circle cx="80" cy="54" r="9" fill="#8a8a90" opacity="0.65" />
        {/* Cat ears */}
        <path d="M73 47 L76 38 L79 46" fill="#7a7a80" opacity="0.6" />
        <path d="M81 46 L84 38 L87 47" fill="#7a7a80" opacity="0.6" />
        <circle cx="77" cy="53" r="1.2" fill="#d4a040" />
        <circle cx="83" cy="53" r="1.2" fill="#d4a040" />
        {/* Dog sitting nicely - right */}
        <ellipse cx="125" cy="68" rx="14" ry="16" fill="#b8843e" opacity="0.6" />
        <circle cx="125" cy="48" r="10" fill="#b8843e" opacity="0.65" />
        <ellipse cx="120" cy="43" rx="4" ry="6" fill="#a06e2e" opacity="0.5" />
        <ellipse cx="130" cy="43" rx="4" ry="6" fill="#a06e2e" opacity="0.5" />
        <circle cx="122" cy="47" r="1.3" fill="#5a4a3a" />
        <circle cx="128" cy="47" r="1.3" fill="#5a4a3a" />
        {/* Small floral garland */}
        <circle cx="55" cy="36" r="3" fill="#d4a0ac" opacity="0.35" />
        <circle cx="65" cy="33" r="2.5" fill="#9bb0c4" opacity="0.3" />
        <circle cx="95" cy="33" r="2.5" fill="#9bb0c4" opacity="0.3" />
        <circle cx="105" cy="36" r="3" fill="#d4a0ac" opacity="0.35" />
        <path d="M55 36 Q65 30 80 32 Q95 30 105 36" stroke="#9bb89a" strokeWidth="0.8" fill="none" opacity="0.3" />
      </g>
      <path d="M10 85 Q50 81 80 85 Q110 89 150 85" stroke="#9bb89a" strokeWidth="1" fill="none" opacity="0.3" />
    </svg>
  );
}

function CocktailScene() {
  return (
    <svg viewBox="0 0 160 100" className="w-36 h-24 opacity-70">
      <defs>
        <filter id="wc3" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence baseFrequency="0.04" numOctaves="4" result="turb" />
          <feDisplacementMap in="SourceGraphic" in2="turb" scale="3" />
        </filter>
      </defs>
      <g filter="url(#wc3)">
        {/* Dog sniffing upward at table */}
        <ellipse cx="45" cy="70" rx="16" ry="12" fill="#dbb882" opacity="0.65" />
        <circle cx="55" cy="55" r="10" fill="#dbb882" opacity="0.7" />
        <ellipse cx="50" cy="50" rx="4" ry="6" fill="#c9a66a" opacity="0.45" />
        <ellipse cx="60" cy="50" rx="4" ry="6" fill="#c9a66a" opacity="0.45" />
        <circle cx="53" cy="54" r="1.3" fill="#5a4a3a" />
        <circle cx="58" cy="54" r="1.3" fill="#5a4a3a" />
        <ellipse cx="56" cy="57" rx="1.5" ry="1" fill="#3a3a3a" />
        {/* Cocktail glass */}
        <path d="M85 30 L90 50 L80 50 Z" fill="none" stroke="#9bb0c4" strokeWidth="1.2" opacity="0.5" />
        <line x1="85" y1="50" x2="85" y2="60" stroke="#9bb0c4" strokeWidth="1" opacity="0.4" />
        <line x1="80" y1="60" x2="90" y2="60" stroke="#9bb0c4" strokeWidth="1" opacity="0.4" />
        <ellipse cx="85" cy="38" rx="5" ry="2" fill="#d4a0ac" opacity="0.3" />
        {/* Cat lounging coolly */}
        <ellipse cx="120" cy="72" rx="16" ry="8" fill="#8a8a90" opacity="0.55" />
        <circle cx="108" cy="68" r="7" fill="#8a8a90" opacity="0.6" />
        <path d="M103 63 L105 56 L107 62" fill="#7a7a80" opacity="0.55" />
        <path d="M108 62 L111 56 L113 63" fill="#7a7a80" opacity="0.55" />
        <circle cx="106" cy="67" r="1" fill="#d4a040" />
        <circle cx="111" cy="67" r="1" fill="#d4a040" />
        {/* Cat tail curling up */}
        <path d="M136 72 Q142 65 138 58" stroke="#8a8a90" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.5" />
        {/* Dog 2 peeking from other side */}
        <circle cx="25" cy="75" r="8" fill="#b8843e" opacity="0.5" />
        <ellipse cx="21" cy="71" rx="3" ry="5" fill="#a06e2e" opacity="0.4" />
        <circle cx="23" cy="74" r="1" fill="#5a4a3a" />
        <circle cx="27" cy="74" r="1" fill="#5a4a3a" />
      </g>
      <path d="M10 85 Q50 81 80 85 Q110 89 150 85" stroke="#9bb89a" strokeWidth="1" fill="none" opacity="0.3" />
    </svg>
  );
}

function DinnerScene() {
  return (
    <svg viewBox="0 0 160 100" className="w-36 h-24 opacity-70">
      <defs>
        <filter id="wc4" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence baseFrequency="0.04" numOctaves="4" result="turb" />
          <feDisplacementMap in="SourceGraphic" in2="turb" scale="3" />
        </filter>
      </defs>
      <g filter="url(#wc4)">
        {/* Table */}
        <rect x="30" y="45" width="100" height="4" rx="2" fill="#c9a66a" opacity="0.3" />
        <line x1="45" y1="49" x2="45" y2="85" stroke="#c9a66a" strokeWidth="2" opacity="0.2" />
        <line x1="115" y1="49" x2="115" y2="85" stroke="#c9a66a" strokeWidth="2" opacity="0.2" />
        {/* Plate on table */}
        <ellipse cx="80" cy="40" rx="12" ry="4" fill="none" stroke="#9bb89a" strokeWidth="1" opacity="0.4" />
        <ellipse cx="80" cy="40" rx="8" ry="2.5" fill="#dbb5bb" opacity="0.2" />
        {/* Cat sitting AT the table like a person */}
        <ellipse cx="80" cy="30" rx="6" ry="7" fill="#8a8a90" opacity="0.55" />
        <circle cx="80" cy="20" r="6" fill="#8a8a90" opacity="0.6" />
        <path d="M76 16 L77 10 L79 15" fill="#7a7a80" opacity="0.55" />
        <path d="M81 15 L83 10 L84 16" fill="#7a7a80" opacity="0.55" />
        <circle cx="78" cy="19" r="0.9" fill="#d4a040" />
        <circle cx="82" cy="19" r="0.9" fill="#d4a040" />
        {/* Dog 1 under table, looking up hopefully */}
        <ellipse cx="55" cy="75" rx="13" ry="10" fill="#dbb882" opacity="0.55" />
        <circle cx="55" cy="62" r="8" fill="#dbb882" opacity="0.6" />
        <circle cx="52" cy="61" r="1.2" fill="#5a4a3a" />
        <circle cx="58" cy="61" r="1.2" fill="#5a4a3a" />
        <ellipse cx="55" cy="64" rx="1.5" ry="1" fill="#3a3a3a" />
        <ellipse cx="50" cy="57" rx="3" ry="5" fill="#c9a66a" opacity="0.4" />
        <ellipse cx="60" cy="57" rx="3" ry="5" fill="#c9a66a" opacity="0.4" />
        {/* Dog 2 under table, tongue out */}
        <ellipse cx="108" cy="75" rx="13" ry="10" fill="#b8843e" opacity="0.5" />
        <circle cx="108" cy="62" r="8" fill="#b8843e" opacity="0.55" />
        <circle cx="105" cy="61" r="1.2" fill="#5a4a3a" />
        <circle cx="111" cy="61" r="1.2" fill="#5a4a3a" />
        <ellipse cx="108" cy="65" rx="1.5" ry="1" fill="#3a3a3a" />
        {/* Tongue sticking out */}
        <ellipse cx="108" cy="67" rx="2" ry="2.5" fill="#e8a0a0" opacity="0.5" />
        <ellipse cx="103" cy="57" rx="3" ry="5" fill="#a06e2e" opacity="0.4" />
        <ellipse cx="113" cy="57" rx="3" ry="5" fill="#a06e2e" opacity="0.4" />
      </g>
    </svg>
  );
}

function CatInDress() {
  return (
    <svg viewBox="0 0 40 50" className="w-8 h-10 opacity-65">
      <defs>
        <filter id="wcDress">
          <feTurbulence baseFrequency="0.05" numOctaves="3" result="turb" />
          <feDisplacementMap in="SourceGraphic" in2="turb" scale="1.5" />
        </filter>
      </defs>
      <g filter="url(#wcDress)">
        <path d="M14 22 L8 46 Q20 50 32 46 L26 22" fill="#d4a0ac" opacity="0.45" />
        <ellipse cx="20" cy="24" rx="8" ry="6" fill="#8a8a90" opacity="0.55" />
        <circle cx="20" cy="14" r="7" fill="#8a8a90" opacity="0.6" />
        <path d="M15 9 L16 3 L18 8" fill="#7a7a80" opacity="0.5" />
        <path d="M22 8 L24 3 L25 9" fill="#7a7a80" opacity="0.5" />
        <circle cx="18" cy="13" r="0.9" fill="#d4a040" />
        <circle cx="22" cy="13" r="0.9" fill="#d4a040" />
      </g>
    </svg>
  );
}

function DogInSuit() {
  return (
    <svg viewBox="0 0 40 50" className="w-8 h-10 opacity-65">
      <defs>
        <filter id="wcSuit">
          <feTurbulence baseFrequency="0.05" numOctaves="3" result="turb" />
          <feDisplacementMap in="SourceGraphic" in2="turb" scale="1.5" />
        </filter>
      </defs>
      <g filter="url(#wcSuit)">
        <rect x="10" y="22" width="20" height="24" rx="3" fill="#5a656f" opacity="0.35" />
        <line x1="20" y1="22" x2="20" y2="46" stroke="#3a3a3a" strokeWidth="0.6" opacity="0.2" />
        <rect x="16" y="22" width="8" height="4" rx="1" fill="white" opacity="0.3" />
        <circle cx="20" cy="26" r="1" fill="#9bb89a" opacity="0.5" />
        <ellipse cx="20" cy="24" rx="9" ry="6" fill="#dbb882" opacity="0.55" />
        <circle cx="20" cy="14" r="7" fill="#dbb882" opacity="0.6" />
        <ellipse cx="16" cy="10" rx="3" ry="4.5" fill="#c9a66a" opacity="0.45" />
        <ellipse cx="24" cy="10" rx="3" ry="4.5" fill="#c9a66a" opacity="0.45" />
        <circle cx="18" cy="13" r="0.9" fill="#5a4a3a" />
        <circle cx="22" cy="13" r="0.9" fill="#5a4a3a" />
        <ellipse cx="20" cy="16" rx="1.2" ry="0.8" fill="#3a3a3a" />
      </g>
    </svg>
  );
}
