export default function Accommodations() {
  return (
    <section id="travel" className="py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-sm tracking-[0.3em] uppercase text-warm-gray mb-3">
          Plan Your Trip
        </p>
        <h2 className="font-serif text-4xl md:text-5xl font-light text-charcoal mb-4">
          Getting There
        </h2>

        <div className="bg-pink-lighter/40 rounded-2xl p-8">
          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <div>
              <div className="w-14 h-14 mx-auto mb-3">
                <DogDriving />
              </div>
              <h4 className="font-medium text-charcoal mb-1">By Car</h4>
              <p className="text-warm-gray text-xs leading-relaxed">
                Take the QEW to the Lakeshore Rd. exit toward Burlington.
                Paid parking is available on-site at the venue.
              </p>
            </div>
            <div>
              <div className="w-14 h-14 mx-auto mb-3">
                <CatOnTrain />
              </div>
              <h4 className="font-medium text-charcoal mb-1">By Transit</h4>
              <p className="text-warm-gray text-xs leading-relaxed">
                Burlington GO station is a short taxi ride from the venue.
                GO Transit connects Burlington to Toronto Union Station.
              </p>
            </div>
            <div>
              <div className="w-14 h-14 mx-auto mb-3">
                <DogWithLuggage />
              </div>
              <h4 className="font-medium text-charcoal mb-1">By Air</h4>
              <p className="text-warm-gray text-xs leading-relaxed">
                Toronto Pearson (YYZ) is ~35 min by car.
                Hamilton Airport (YHM) is ~20 min away.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DogDriving() {
  return (
    <svg viewBox="0 0 60 50" className="w-full h-full opacity-70">
      <defs>
        <filter id="wcDrive">
          <feTurbulence baseFrequency="0.04" numOctaves="3" result="turb" />
          <feDisplacementMap in="SourceGraphic" in2="turb" scale="2" />
        </filter>
      </defs>
      <g filter="url(#wcDrive)">
        <rect x="8" y="22" width="44" height="16" rx="4" fill="#9bb89a" opacity="0.35" />
        <path d="M16 22 Q20 10 30 10 Q40 10 44 22" fill="#9bb89a" opacity="0.25" />
        <circle cx="16" cy="38" r="4" fill="#7a7a80" opacity="0.3" />
        <circle cx="44" cy="38" r="4" fill="#7a7a80" opacity="0.3" />
        <circle cx="30" cy="16" r="7" fill="#dbb882" opacity="0.65" />
        <ellipse cx="26" cy="12" rx="3" ry="4" fill="#c9a66a" opacity="0.45" />
        <ellipse cx="34" cy="12" rx="3" ry="4" fill="#c9a66a" opacity="0.45" />
        <circle cx="28" cy="15" r="1" fill="#5a4a3a" />
        <circle cx="33" cy="15" r="1" fill="#5a4a3a" />
        <ellipse cx="30.5" cy="18" rx="1.5" ry="1" fill="#3a3a3a" />
        <path d="M31 19.5 Q33 23 36 21" stroke="#e8a0a0" strokeWidth="1.5" fill="none" opacity="0.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function CatOnTrain() {
  return (
    <svg viewBox="0 0 60 50" className="w-full h-full opacity-70">
      <defs>
        <filter id="wcTrain">
          <feTurbulence baseFrequency="0.04" numOctaves="3" result="turb" />
          <feDisplacementMap in="SourceGraphic" in2="turb" scale="2" />
        </filter>
      </defs>
      <g filter="url(#wcTrain)">
        <rect x="10" y="18" width="40" height="20" rx="4" fill="#9bb0c4" opacity="0.3" />
        <rect x="14" y="22" width="10" height="8" rx="1" fill="#cdd8e4" opacity="0.4" />
        <rect x="28" y="22" width="10" height="8" rx="1" fill="#cdd8e4" opacity="0.4" />
        <circle cx="18" cy="40" r="3" fill="#7a7a80" opacity="0.3" />
        <circle cx="42" cy="40" r="3" fill="#7a7a80" opacity="0.3" />
        <ellipse cx="33" cy="20" rx="6" ry="7" fill="#8a8a90" opacity="0.55" />
        <circle cx="33" cy="14" r="6" fill="#8a8a90" opacity="0.6" />
        <path d="M28 10 L30 4 L32 9" fill="#7a7a80" opacity="0.5" />
        <path d="M34 9 L36 4 L38 10" fill="#7a7a80" opacity="0.5" />
        <circle cx="31" cy="13" r="0.8" fill="#d4a040" />
        <circle cx="35" cy="13" r="0.8" fill="#d4a040" />
      </g>
    </svg>
  );
}

function DogWithLuggage() {
  return (
    <svg viewBox="0 0 60 50" className="w-full h-full opacity-70">
      <defs>
        <filter id="wcFly">
          <feTurbulence baseFrequency="0.04" numOctaves="3" result="turb" />
          <feDisplacementMap in="SourceGraphic" in2="turb" scale="2" />
        </filter>
      </defs>
      <g filter="url(#wcFly)">
        {/* Suitcase */}
        <rect x="10" y="24" width="16" height="18" rx="2" fill="#d4a0ac" opacity="0.4" />
        <rect x="14" y="20" width="8" height="4" rx="1" fill="#d4a0ac" opacity="0.3" />
        <line x1="18" y1="28" x2="18" y2="38" stroke="#b5627a" strokeWidth="0.8" opacity="0.3" />
        {/* Dog sitting next to suitcase */}
        <ellipse cx="40" cy="36" rx="11" ry="12" fill="#b8843e" opacity="0.55" />
        <circle cx="40" cy="22" r="8" fill="#b8843e" opacity="0.6" />
        <ellipse cx="35" cy="18" rx="3.5" ry="5" fill="#a06e2e" opacity="0.45" />
        <ellipse cx="45" cy="18" rx="3.5" ry="5" fill="#a06e2e" opacity="0.45" />
        <circle cx="37" cy="21" r="1" fill="#5a4a3a" />
        <circle cx="43" cy="21" r="1" fill="#5a4a3a" />
        <ellipse cx="40" cy="24" rx="1.5" ry="1" fill="#3a3a3a" />
        {/* Pilot hat */}
        <ellipse cx="40" cy="15" rx="9" ry="2.5" fill="#9bb0c4" opacity="0.4" />
        <rect x="36" y="12" width="8" height="3" rx="1" fill="#9bb0c4" opacity="0.35" />
      </g>
    </svg>
  );
}
