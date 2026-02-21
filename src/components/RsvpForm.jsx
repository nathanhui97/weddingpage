import { useState } from "react";

export default function RsvpForm({ submitted, onSubmit }) {
  const [attending, setAttending] = useState(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [plusCount, setPlusCount] = useState(0);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (attending === null) errs.attending = true;
    if (!firstName.trim()) errs.firstName = true;
    if (!lastName.trim()) errs.lastName = true;
    if (attending && !email.trim()) errs.email = true;
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    console.log("RSVP Submitted:", { attending, firstName, lastName, email, plusCount, message });
    onSubmit();
  };

  if (submitted) {
    return (
      <section id="rsvp" className="py-20 px-6 bg-green-lighter/30">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-green-lighter flex items-center justify-center">
            <CheckIcon className="w-8 h-8 text-sage-dark" />
          </div>
          <h2 className="font-serif text-4xl text-charcoal mb-4">Thank You!</h2>
          <p className="text-warm-gray leading-relaxed">
            Your RSVP has been received. We can&apos;t wait to celebrate with you!
          </p>
          <div className="mt-6 flex items-center justify-center gap-1">
            <PawPrint className="w-5 h-5 text-rose opacity-50" />
            <PawPrint className="w-5 h-5 text-sage opacity-50" />
            <PawPrint className="w-5 h-5 text-rose opacity-50" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="rsvp" className="py-20 px-6 bg-green-lighter/30">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-sm tracking-[0.3em] uppercase text-warm-gray mb-3">
            Will You Join Us?
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-charcoal mb-4">
            RSVP
          </h2>
          <p className="text-sm text-warm-gray">
            Please respond by{" "}
            <span className="text-pink-dark font-semibold">May 1, 2026</span>
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-sm border border-pink-light/20"
        >
          {/* Attendance */}
          <fieldset className="mb-8">
            <legend className="font-serif text-xl text-charcoal mb-4">
              Will you be attending?
            </legend>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setAttending(true)}
                className={`flex-1 py-3 rounded-xl text-sm font-medium tracking-wider uppercase transition-all border-2 ${
                  attending === true
                    ? "bg-sage text-white border-sage shadow-md"
                    : "bg-transparent text-charcoal border-sage/30 hover:border-sage"
                }`}
              >
                Joyfully Accept
              </button>
              <button
                type="button"
                onClick={() => setAttending(false)}
                className={`flex-1 py-3 rounded-xl text-sm font-medium tracking-wider uppercase transition-all border-2 ${
                  attending === false
                    ? "bg-rose text-white border-rose shadow-md"
                    : "bg-transparent text-charcoal border-rose/30 hover:border-rose"
                }`}
              >
                Respectfully Decline
              </button>
            </div>
            {errors.attending && (
              <p className="text-pink-dark text-xs mt-2">Please select an option</p>
            )}
          </fieldset>

          {/* Name — always shown once they pick accept or decline */}
          {attending !== null && (
            <div className="mb-8">
              <h3 className="font-serif text-xl text-charcoal mb-4">Your Details</h3>
              <div className="bg-ivory/50 rounded-xl p-5 border border-green-light/20">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="First name"
                      className={`w-full px-4 py-2.5 rounded-lg bg-white border text-sm ${
                        errors.firstName ? "border-pink-dark" : "border-green-light/40"
                      } placeholder:text-warm-gray/40`}
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Last name"
                      className={`w-full px-4 py-2.5 rounded-lg bg-white border text-sm ${
                        errors.lastName ? "border-pink-dark" : "border-green-light/40"
                      } placeholder:text-warm-gray/40`}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Email + plus count — only when accepting */}
          {attending && (
            <div className="mb-8 space-y-6">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className={`w-full px-4 py-3 rounded-xl bg-ivory border text-sm ${
                    errors.email ? "border-pink-dark" : "border-green-light/50"
                  } placeholder:text-warm-gray/40`}
                />
                {errors.email && (
                  <p className="text-pink-dark text-xs mt-1">Email is required</p>
                )}
              </div>

              {/* Plus count */}
              <div className="bg-ivory/50 rounded-xl p-5 border border-green-light/20">
                <label className="block text-xs tracking-wider uppercase text-warm-gray font-medium mb-2">
                  Number of additional guests
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPlusCount(Math.max(0, plusCount - 1))}
                    className="w-9 h-9 rounded-lg border border-green-light/40 bg-white text-charcoal flex items-center justify-center hover:border-sage transition-colors text-lg"
                  >
                    &minus;
                  </button>
                  <span className="font-serif text-xl text-charcoal w-8 text-center tabular-nums">
                    {plusCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPlusCount(Math.min(10, plusCount + 1))}
                    className="w-9 h-9 rounded-lg border border-green-light/40 bg-white text-charcoal flex items-center justify-center hover:border-sage transition-colors text-lg"
                  >
                    +
                  </button>
                  <span className="text-xs text-warm-gray ml-1">
                    {plusCount === 0
                      ? "Just me"
                      : `+ ${plusCount} guest${plusCount > 1 ? "s" : ""}`}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Message + Submit — only after choosing */}
          {attending !== null && (
            <>
              <div className="mb-8">
                <label className="block text-sm font-medium text-charcoal mb-2">
                  Leave us a note{" "}
                  <span className="text-warm-gray font-normal">(optional)</span>
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  placeholder="Any song requests? Words of wisdom?"
                  className="w-full px-4 py-3 rounded-xl bg-ivory border border-green-light/50 text-sm placeholder:text-warm-gray/40 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-sage text-white text-sm font-medium tracking-widest uppercase rounded-xl hover:bg-sage-dark transition-colors shadow-md hover:shadow-lg"
              >
                {attending === false ? "Send Regrets" : "Send RSVP"}
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

function CheckIcon({ className }) {
  return (
    <svg viewBox="0 0 40 40" className={className}>
      <defs>
        <filter id="wcCheck">
          <feTurbulence baseFrequency="0.05" numOctaves="3" result="turb" />
          <feDisplacementMap in="SourceGraphic" in2="turb" scale="1.5" />
        </filter>
      </defs>
      <g filter="url(#wcCheck)">
        <circle cx="20" cy="18" r="10" fill="#dbb882" opacity="0.6" />
        <ellipse cx="15" cy="14" rx="3.5" ry="5" fill="#c9a66a" opacity="0.45" />
        <ellipse cx="25" cy="14" rx="3.5" ry="5" fill="#c9a66a" opacity="0.45" />
        <circle cx="17" cy="17" r="1.2" fill="#5a4a3a" />
        <circle cx="23" cy="17" r="1.2" fill="#5a4a3a" />
        <ellipse cx="20" cy="20" rx="1.5" ry="1" fill="#3a3a3a" />
        <path d="M18 22 Q20 25 22 22" stroke="#5a4a3a" strokeWidth="0.8" fill="none" />
        <path d="M10 30 L16 36 L30 22" stroke="#9bb89a" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
      </g>
    </svg>
  );
}

function PawPrint({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <defs>
        <filter id="wcPawRsvp">
          <feTurbulence baseFrequency="0.06" numOctaves="3" result="turb" />
          <feDisplacementMap in="SourceGraphic" in2="turb" scale="1" />
        </filter>
      </defs>
      <g filter="url(#wcPawRsvp)" opacity="0.5">
        <ellipse cx="8" cy="7" rx="2.2" ry="2.8" fill="currentColor" />
        <ellipse cx="16" cy="7" rx="2.2" ry="2.8" fill="currentColor" />
        <ellipse cx="4.5" cy="13" rx="2" ry="2.5" fill="currentColor" />
        <ellipse cx="19.5" cy="13" rx="2" ry="2.5" fill="currentColor" />
        <path d="M12 22c-4 0-7-3-7-5.5S9 12 12 12s7 2 7 4.5S16 22 12 22z" fill="currentColor" />
      </g>
    </svg>
  );
}
