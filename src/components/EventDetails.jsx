export default function EventDetails() {
  return (
    <section id="details" className="py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-sm tracking-[0.3em] uppercase text-warm-gray mb-3">
          The Celebration
        </p>
        <h2 className="font-serif text-4xl md:text-5xl font-light text-charcoal mb-12">
          Wedding Details
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Ceremony */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-sm border border-green-light/30">
            <div className="w-20 h-20 mx-auto mb-4">
              <CeremonyPets />
            </div>
            <h3 className="font-serif text-2xl text-sage-dark mb-2">Ceremony</h3>
            <p className="text-warm-gray text-sm leading-relaxed">
              Please join us as we exchange vows and celebrate our love.
            </p>
            <div className="mt-5 space-y-1 text-charcoal">
              <p className="font-medium">5:30 PM</p>
              <p className="text-sm text-warm-gray">Spencer&apos;s at the Waterfront</p>
            </div>
          </div>

          {/* Reception */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-sm border border-pink-light/30">
            <div className="w-20 h-20 mx-auto mb-4">
              <ReceptionPets />
            </div>
            <h3 className="font-serif text-2xl text-pink-dark mb-2">Reception</h3>
            <p className="text-warm-gray text-sm leading-relaxed">
              Dinner, drinks, dancing, and a whole lot of fun to follow.
            </p>
            <div className="mt-5 space-y-1 text-charcoal">
              <p className="font-medium">7:30 PM</p>
              <p className="text-sm text-warm-gray">Spencer&apos;s at the Waterfront</p>
            </div>
          </div>
        </div>

        {/* Venue — full-width card */}
        <div className="mt-12 bg-white/60 backdrop-blur-sm rounded-2xl shadow-sm border border-blue-light/30 p-8 md:py-12 md:px-12 flex flex-col md:flex-row items-center gap-8 md:gap-14">
          {/* Pet watercolor illustration — bigger */}
          <div className="shrink-0">
            <PetsAtWaterfront />
          </div>
          {/* Venue info — takes remaining space */}
          <div className="flex-1 text-center md:text-left">
            <p className="text-[10px] tracking-[0.3em] uppercase text-warm-gray mb-1">Venue</p>
            <h3 className="font-serif text-3xl md:text-4xl text-charcoal mb-3">
              Spencer&apos;s at the Waterfront
            </h3>
            <p className="text-warm-gray text-sm leading-relaxed mb-1">
              1340 Lakeshore Rd., Burlington, ON L7S 1B1
            </p>
            <p className="text-warm-gray/60 text-xs mb-2">
              Paid parking available on-site
            </p>
            <p className="text-warm-gray text-sm leading-relaxed mt-3 mb-5">
              A stunning lakeside venue offering breathtaking views of Lake Ontario.
            </p>
            <a
              href="https://maps.google.com/?q=Spencer's+at+the+Waterfront+1340+Lakeshore+Rd+Burlington+ON"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-6 py-2.5 bg-sage text-white rounded-full hover:bg-sage-dark transition-colors text-xs font-medium tracking-wider uppercase"
            >
              Get Directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function CeremonyPets() {
  return (
    <svg viewBox="0 0 80 80" className="w-full h-full">
      <defs>
        <filter id="wcCeremony">
          <feTurbulence baseFrequency="0.04" numOctaves="4" result="turb" />
          <feDisplacementMap in="SourceGraphic" in2="turb" scale="2" />
        </filter>
      </defs>
      <g filter="url(#wcCeremony)">
        {/* Two dogs sitting with rings between them */}
        <ellipse cx="25" cy="55" rx="12" ry="14" fill="#dbb882" opacity="0.6" />
        <circle cx="25" cy="38" r="9" fill="#dbb882" opacity="0.65" />
        <ellipse cx="20" cy="34" rx="4" ry="5" fill="#c9a66a" opacity="0.45" />
        <ellipse cx="30" cy="34" rx="4" ry="5" fill="#c9a66a" opacity="0.45" />
        <circle cx="22" cy="37" r="1.2" fill="#5a4a3a" />
        <circle cx="28" cy="37" r="1.2" fill="#5a4a3a" />
        <ellipse cx="55" cy="55" rx="12" ry="14" fill="#b8843e" opacity="0.55" />
        <circle cx="55" cy="38" r="9" fill="#b8843e" opacity="0.6" />
        <ellipse cx="50" cy="34" rx="4" ry="5" fill="#a06e2e" opacity="0.45" />
        <ellipse cx="60" cy="34" rx="4" ry="5" fill="#a06e2e" opacity="0.45" />
        <circle cx="52" cy="37" r="1.2" fill="#5a4a3a" />
        <circle cx="58" cy="37" r="1.2" fill="#5a4a3a" />
        {/* Rings */}
        <circle cx="37" cy="48" r="6" fill="none" stroke="#c9a96e" strokeWidth="1.5" opacity="0.5" />
        <circle cx="43" cy="48" r="6" fill="none" stroke="#c9a96e" strokeWidth="1.5" opacity="0.5" />
      </g>
    </svg>
  );
}

function ReceptionPets() {
  return (
    <svg viewBox="0 0 80 80" className="w-full h-full">
      <defs>
        <filter id="wcReception">
          <feTurbulence baseFrequency="0.04" numOctaves="4" result="turb" />
          <feDisplacementMap in="SourceGraphic" in2="turb" scale="2" />
        </filter>
      </defs>
      <g filter="url(#wcReception)">
        {/* Cat DJ-ing on turntable */}
        <ellipse cx="40" cy="55" rx="12" ry="10" fill="#8a8a90" opacity="0.55" />
        <circle cx="40" cy="40" r="9" fill="#8a8a90" opacity="0.6" />
        <path d="M33 34 L35 26 L37 33" fill="#7a7a80" opacity="0.5" />
        <path d="M43 33 L45 26 L47 34" fill="#7a7a80" opacity="0.5" />
        <circle cx="37" cy="39" r="1" fill="#d4a040" />
        <circle cx="43" cy="39" r="1" fill="#d4a040" />
        {/* Music notes */}
        <circle cx="18" cy="25" r="2.5" fill="#d4a0ac" opacity="0.4" />
        <line x1="20.5" y1="25" x2="20.5" y2="15" stroke="#d4a0ac" strokeWidth="1" opacity="0.4" />
        <circle cx="62" cy="22" r="2.5" fill="#9bb0c4" opacity="0.4" />
        <line x1="64.5" y1="22" x2="64.5" y2="12" stroke="#9bb0c4" strokeWidth="1" opacity="0.4" />
        <circle cx="55" cy="30" r="2" fill="#9bb89a" opacity="0.35" />
        <line x1="57" y1="30" x2="57" y2="22" stroke="#9bb89a" strokeWidth="1" opacity="0.35" />
        {/* Dog paws dancing */}
        <ellipse cx="16" cy="62" rx="5" ry="3" fill="#dbb882" opacity="0.4" />
        <ellipse cx="64" cy="60" rx="5" ry="3" fill="#b8843e" opacity="0.4" />
        <ellipse cx="14" cy="55" rx="4" ry="3" fill="#dbb882" opacity="0.35" />
        <ellipse cx="66" cy="53" rx="4" ry="3" fill="#b8843e" opacity="0.35" />
      </g>
    </svg>
  );
}

function PetsAtWaterfront() {
  return (
    <svg viewBox="0 0 180 120" className="w-52 h-36 md:w-64 md:h-44 lg:w-72 lg:h-48 opacity-75">
      <defs>
        <filter id="wcVenue">
          <feTurbulence baseFrequency="0.03" numOctaves="4" result="turb" />
          <feDisplacementMap in="SourceGraphic" in2="turb" scale="2.5" />
        </filter>
      </defs>
      <g filter="url(#wcVenue)">
        {/* Water / waves at bottom */}
        <path d="M0 95 Q20 88 40 95 Q60 102 80 95 Q100 88 120 95 Q140 102 160 95 Q170 91 180 95 L180 120 L0 120Z" fill="#9bb0c4" opacity="0.2" />
        <path d="M0 100 Q25 94 50 100 Q75 106 100 100 Q125 94 150 100 Q165 104 180 100 L180 120 L0 120Z" fill="#9bb0c4" opacity="0.15" />

        {/* Grass / ground */}
        <ellipse cx="90" cy="88" rx="75" ry="6" fill="#9bb89a" opacity="0.2" />

        {/* Dog 1 — lighter golden, left */}
        <ellipse cx="45" cy="78" rx="14" ry="15" fill="#dbb882" opacity="0.6" />
        <circle cx="45" cy="58" r="11" fill="#dbb882" opacity="0.65" />
        <ellipse cx="39" cy="53" rx="4.5" ry="6" fill="#c9a66a" opacity="0.45" />
        <ellipse cx="51" cy="53" rx="4.5" ry="6" fill="#c9a66a" opacity="0.45" />
        <circle cx="42" cy="57" r="1.3" fill="#5a4a3a" />
        <circle cx="48" cy="57" r="1.3" fill="#5a4a3a" />
        <ellipse cx="45" cy="61" rx="1.8" ry="1.1" fill="#3a3a3a" />
        <path d="M43 63 Q45 66 47 63" stroke="#5a4a3a" strokeWidth="0.6" fill="none" opacity="0.4" />
        {/* Tail */}
        <path d="M59 70 Q68 58 65 48" stroke="#c9a66a" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.35" />

        {/* Cat — center, sitting tall */}
        <ellipse cx="90" cy="76" rx="10" ry="14" fill="#8a8a90" opacity="0.55" />
        <circle cx="90" cy="56" r="9" fill="#8a8a90" opacity="0.6" />
        <path d="M84 50 L86 41 L88 49" fill="#7a7a80" opacity="0.5" />
        <path d="M92 49 L94 41 L96 50" fill="#7a7a80" opacity="0.5" />
        <circle cx="87" cy="55" r="1.1" fill="#c49530" opacity="0.55" />
        <circle cx="93" cy="55" r="1.1" fill="#c49530" opacity="0.55" />
        {/* Tail curling */}
        <path d="M100 80 Q108 72 105 62" stroke="#8a8a90" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.35" />

        {/* Dog 2 — darker golden, right */}
        <ellipse cx="135" cy="78" rx="14" ry="15" fill="#b8843e" opacity="0.55" />
        <circle cx="135" cy="58" r="11" fill="#b8843e" opacity="0.6" />
        <ellipse cx="129" cy="53" rx="4.5" ry="6" fill="#a06e2e" opacity="0.4" />
        <ellipse cx="141" cy="53" rx="4.5" ry="6" fill="#a06e2e" opacity="0.4" />
        <circle cx="132" cy="57" r="1.3" fill="#5a4a3a" />
        <circle cx="138" cy="57" r="1.3" fill="#5a4a3a" />
        <ellipse cx="135" cy="61" rx="1.8" ry="1.1" fill="#3a3a3a" />
        <path d="M133 63 Q135 66 137 63" stroke="#5a4a3a" strokeWidth="0.6" fill="none" opacity="0.4" />
        {/* Tongue */}
        <ellipse cx="135.5" cy="64" rx="1.5" ry="2.2" fill="#d4a0a0" opacity="0.4" />

        {/* Sun / sky glow */}
        <circle cx="150" cy="18" r="12" fill="#c9a96e" opacity="0.1" />
        <circle cx="150" cy="18" r="8" fill="#c9a96e" opacity="0.08" />

        {/* Small birds */}
        <path d="M30 20 Q33 16 36 20" stroke="#7a7a80" strokeWidth="0.8" fill="none" opacity="0.2" />
        <path d="M40 15 Q43 11 46 15" stroke="#7a7a80" strokeWidth="0.8" fill="none" opacity="0.15" />

        {/* Tiny flowers at ground */}
        <circle cx="25" cy="86" r="2" fill="#d4a0ac" opacity="0.25" />
        <circle cx="70" cy="84" r="1.5" fill="#9bb0c4" opacity="0.2" />
        <circle cx="115" cy="85" r="1.8" fill="#d4a0ac" opacity="0.2" />
        <circle cx="155" cy="86" r="2" fill="#9bb0c4" opacity="0.22" />
      </g>
    </svg>
  );
}
