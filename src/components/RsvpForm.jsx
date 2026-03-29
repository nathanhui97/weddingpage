import { useEffect, useState } from "react";

export default function RsvpForm({ submitted, onSubmit }) {
  const [attending, setAttending] = useState(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [plusCount, setPlusCount] = useState(0);
  const [guestNames, setGuestNames] = useState([]);
  const [kidsCount, setKidsCount] = useState(0);
  const [kidNames, setKidNames] = useState([]);
  const [allergies, setAllergies] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    setGuestNames((prev) => {
      if (plusCount === prev.length) return prev;
      if (plusCount > prev.length) {
        return [...prev, ...Array(plusCount - prev.length).fill("")];
      }
      return prev.slice(0, plusCount);
    });
  }, [plusCount]);

  useEffect(() => {
    setKidNames((prev) => {
      if (kidsCount === prev.length) return prev;
      if (kidsCount > prev.length) {
        return [...prev, ...Array(kidsCount - prev.length).fill("")];
      }
      return prev.slice(0, kidsCount);
    });
  }, [kidsCount]);

  const validate = () => {
    const errs = {};
    if (attending === null) errs.attending = true;
    if (!firstName.trim()) errs.firstName = true;
    if (!lastName.trim()) errs.lastName = true;
    if (attending && !email.trim()) errs.email = true;
    if (attending && plusCount > 0) {
      const guestNameErrs = Array.from({ length: plusCount }, (_, i) => {
        const n = guestNames[i];
        return !(n ?? "").trim();
      });
      if (guestNameErrs.some(Boolean)) errs.guestNames = guestNameErrs;
    }
    if (attending && kidsCount > 0) {
      const kidNameErrs = Array.from({ length: kidsCount }, (_, i) => {
        const n = kidNames[i];
        return !(n ?? "").trim();
      });
      if (kidNameErrs.some(Boolean)) errs.kidNames = kidNameErrs;
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const url = import.meta.env.VITE_GOOGLE_SCRIPT_URL;
    if (!url || typeof url !== "string" || !url.trim()) {
      setSubmitError(
        "RSVP isn’t connected yet. Add VITE_GOOGLE_SCRIPT_URL to your environment (see .env.example)."
      );
      return;
    }

    const payload = {
      attending,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      plusCount,
      guestNames:
        plusCount > 0
          ? Array.from({ length: plusCount }, (_, i) => (guestNames[i] ?? "").trim())
          : [],
      kidsCount,
      kidNames:
        kidsCount > 0
          ? Array.from({ length: kidsCount }, (_, i) => (kidNames[i] ?? "").trim())
          : [],
      allergies: allergies.trim() || undefined,
      message: message.trim(),
    };

    setSubmitError("");
    setSubmitting(true);
    try {
      const res = await fetch(url.trim(), {
        method: "POST",
        body: JSON.stringify(payload),
        headers: { "Content-Type": "text/plain;charset=utf-8" },
      });
      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch {
        data = null;
      }
      if (!res.ok || !data?.ok) {
        const msg =
          (data && typeof data.error === "string" && data.error) ||
          text ||
          `Request failed (${res.status})`;
        throw new Error(msg);
      }
      onSubmit();
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const setGuestNameAt = (index, value) => {
    setGuestNames((prev) => {
      const next = [...prev];
      while (next.length <= index) next.push("");
      next[index] = value;
      return next;
    });
  };

  const setKidNameAt = (index, value) => {
    setKidNames((prev) => {
      const next = [...prev];
      while (next.length <= index) next.push("");
      next[index] = value;
      return next;
    });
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

              {/* Plus-one (max 1 adult guest) */}
              <div className="bg-ivory/50 rounded-xl p-5 border border-green-light/20">
                <label className="block text-xs tracking-wider uppercase text-warm-gray font-medium mb-1">
                  Plus-one (adult)
                </label>
                <p className="text-xs text-warm-gray mb-3">
                  You may bring one guest. Children are counted separately below.
                </p>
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
                    onClick={() => setPlusCount(Math.min(1, plusCount + 1))}
                    disabled={plusCount >= 1}
                    className="w-9 h-9 rounded-lg border border-green-light/40 bg-white text-charcoal flex items-center justify-center hover:border-sage transition-colors text-lg disabled:opacity-40 disabled:pointer-events-none"
                  >
                    +
                  </button>
                  <span className="text-xs text-warm-gray ml-1">
                    {plusCount === 0 ? "No plus-one" : "1 plus-one"}
                  </span>
                </div>
              </div>

              {plusCount > 0 && (
                <div className="bg-ivory/50 rounded-xl p-5 border border-green-light/20">
                  <h3 className="font-serif text-lg text-charcoal mb-1">
                    Plus-one name
                  </h3>
                  <p className="text-xs text-warm-gray mb-4">
                    Please enter your guest&apos;s full name.
                  </p>
                  <div className="space-y-3">
                    {Array.from({ length: plusCount }, (_, i) => (
                      <div key={i}>
                        <label
                          htmlFor={`guest-name-${i}`}
                          className="block text-xs font-medium text-warm-gray mb-1.5"
                        >
                          Full name
                        </label>
                        <input
                          id={`guest-name-${i}`}
                          type="text"
                          value={guestNames[i] ?? ""}
                          onChange={(e) => setGuestNameAt(i, e.target.value)}
                          placeholder="Full name"
                          className={`w-full px-4 py-2.5 rounded-lg bg-white border text-sm ${
                            errors.guestNames?.[i]
                              ? "border-pink-dark"
                              : "border-green-light/40"
                          } placeholder:text-warm-gray/40`}
                        />
                      </div>
                    ))}
                  </div>
                  {errors.guestNames?.some(Boolean) && (
                    <p className="text-pink-dark text-xs mt-3">
                      Please enter your plus-one&apos;s full name.
                    </p>
                  )}
                </div>
              )}

              {/* Children */}
              <div className="bg-ivory/50 rounded-xl p-5 border border-green-light/20">
                <h3 className="font-serif text-lg text-charcoal mb-1">Children</h3>
                <p className="text-xs text-warm-gray mb-3">
                  How many children will join you? We&apos;ll ask for each child&apos;s name
                  for our headcount.
                </p>
                <div className="flex items-center gap-3 mb-4">
                  <button
                    type="button"
                    onClick={() => setKidsCount(Math.max(0, kidsCount - 1))}
                    className="w-9 h-9 rounded-lg border border-green-light/40 bg-white text-charcoal flex items-center justify-center hover:border-sage transition-colors text-lg"
                  >
                    &minus;
                  </button>
                  <span className="font-serif text-xl text-charcoal w-8 text-center tabular-nums">
                    {kidsCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => setKidsCount(Math.min(6, kidsCount + 1))}
                    className="w-9 h-9 rounded-lg border border-green-light/40 bg-white text-charcoal flex items-center justify-center hover:border-sage transition-colors text-lg"
                  >
                    +
                  </button>
                  <span className="text-xs text-warm-gray ml-1">
                    {kidsCount === 0
                      ? "No children"
                      : `${kidsCount} child${kidsCount > 1 ? "ren" : ""}`}
                  </span>
                </div>

                {kidsCount > 0 && (
                  <div className="space-y-3 pt-2 border-t border-green-light/20">
                    {Array.from({ length: kidsCount }, (_, i) => (
                      <div key={i}>
                        <label
                          htmlFor={`kid-name-${i}`}
                          className="block text-xs font-medium text-warm-gray mb-1.5"
                        >
                          Child {i + 1}
                        </label>
                        <input
                          id={`kid-name-${i}`}
                          type="text"
                          value={kidNames[i] ?? ""}
                          onChange={(e) => setKidNameAt(i, e.target.value)}
                          placeholder="Full name"
                          className={`w-full px-4 py-2.5 rounded-lg bg-white border text-sm ${
                            errors.kidNames?.[i]
                              ? "border-pink-dark"
                              : "border-green-light/40"
                          } placeholder:text-warm-gray/40`}
                        />
                      </div>
                    ))}
                    {errors.kidNames?.some(Boolean) && (
                      <p className="text-pink-dark text-xs mt-1">
                        Please enter a name for each child.
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div>
                <label
                  htmlFor="rsvp-allergies"
                  className="block text-sm font-medium text-charcoal mb-2"
                >
                  Allergies &amp; dietary restrictions{" "}
                  <span className="text-warm-gray font-normal">(optional)</span>
                </label>
                <p className="text-xs text-warm-gray mb-2">
                  Help our caterers plan safely—list anything we should know, by person if
                  helpful.
                </p>
                <textarea
                  id="rsvp-allergies"
                  value={allergies}
                  onChange={(e) => setAllergies(e.target.value)}
                  rows={3}
                  placeholder="e.g. nut allergy, vegetarian, gluten-free…"
                  className="w-full px-4 py-3 rounded-xl bg-ivory border border-green-light/50 text-sm placeholder:text-warm-gray/40 resize-none"
                />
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

              {submitError && (
                <p
                  className="mb-4 text-sm text-pink-dark text-center leading-relaxed"
                  role="alert"
                >
                  {submitError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 bg-sage text-white text-sm font-medium tracking-widest uppercase rounded-xl hover:bg-sage-dark transition-colors shadow-md hover:shadow-lg disabled:opacity-60 disabled:pointer-events-none"
              >
                {submitting
                  ? "Sending…"
                  : attending === false
                    ? "Send Regrets"
                    : "Send RSVP"}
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
