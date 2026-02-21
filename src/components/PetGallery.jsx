export default function PetGallery() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-sm tracking-[0.3em] uppercase text-warm-gray mb-3">
          Meet the Real Stars
        </p>
        <h2 className="font-serif text-4xl md:text-5xl font-light text-charcoal mb-4">
          Our Fur Family
        </h2>
        <p className="text-sm text-warm-gray mb-12 max-w-md mx-auto">
          The wedding party wouldn&apos;t be complete without our beloved fur babies.
          They send their love (and want treats).
        </p>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Dogs */}
          <div className="group">
            <div className="relative overflow-hidden rounded-2xl shadow-lg">
              <img
                src="/dogs-harness.png"
                alt="Our two golden retrievers"
                className="w-full h-80 object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white text-left">
                <h3 className="font-serif text-2xl">The Golden Duo</h3>
                <p className="text-sm opacity-80 mt-1">
                  Our loyal, goofy, and treat-obsessed best friends
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-center gap-1">
              <PawPrint className="w-4 h-4 text-gold opacity-50" />
              <PawPrint className="w-4 h-4 text-gold opacity-50" />
            </div>
          </div>

          {/* Cat */}
          <div className="group">
            <div className="relative overflow-hidden rounded-2xl shadow-lg">
              <img
                src="/cat.png"
                alt="Our British Shorthair cat"
                className="w-full h-80 object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white text-left">
                <h3 className="font-serif text-2xl">The Boss</h3>
                <p className="text-sm opacity-80 mt-1">
                  Our regal British Shorthair who rules the household
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-center gap-1">
              <CatPaw className="w-4 h-4 text-warm-gray opacity-50" />
            </div>
          </div>
        </div>

        {/* Second dogs photo */}
        <div className="mt-8 group max-w-lg mx-auto">
          <div className="relative overflow-hidden rounded-2xl shadow-lg">
            <img
              src="/dogs-bandana.png"
              alt="Our golden retrievers in holiday bandanas"
              className="w-full h-72 object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white text-left">
              <h3 className="font-serif text-xl">Always ready for a celebration</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PawPrint({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <ellipse cx="8" cy="7" rx="2.2" ry="2.8" />
      <ellipse cx="16" cy="7" rx="2.2" ry="2.8" />
      <ellipse cx="4.5" cy="13" rx="2" ry="2.5" />
      <ellipse cx="19.5" cy="13" rx="2" ry="2.5" />
      <path d="M12 22c-4 0-7-3-7-5.5S9 12 12 12s7 2 7 4.5S16 22 12 22z" />
    </svg>
  );
}

function CatPaw({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <ellipse cx="8.5" cy="8" rx="2" ry="2.5" />
      <ellipse cx="15.5" cy="8" rx="2" ry="2.5" />
      <ellipse cx="5" cy="13.5" rx="1.8" ry="2.2" />
      <ellipse cx="19" cy="13.5" rx="1.8" ry="2.2" />
      <path d="M12 21c-3.5 0-6-2.5-6-4.5S9.5 13 12 13s6 1 6 3.5S15.5 21 12 21z" />
    </svg>
  );
}
