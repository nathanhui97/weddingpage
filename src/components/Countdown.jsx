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

export default function Countdown() {
  const [time, setTime] = useState(calcTimeLeft);

  useEffect(() => {
    const id = setInterval(() => setTime(calcTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!time) {
    return (
      <section className="py-16 text-center">
        <p className="font-serif text-4xl text-sage-dark">Today is the day!</p>
      </section>
    );
  }

  const units = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  return (
    <section className="py-16 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-sm tracking-[0.3em] uppercase text-warm-gray mb-8">
          Counting down to our special day
        </p>
        <div className="flex items-center justify-center gap-4 md:gap-8">
          {units.map((u, i) => (
            <div key={u.label} className="flex items-center gap-4 md:gap-8">
              <div className="flex flex-col items-center">
                <span className="font-serif text-4xl md:text-6xl font-light text-sage-dark tabular-nums">
                  {String(u.value).padStart(2, "0")}
                </span>
                <span className="text-[10px] md:text-xs tracking-[0.25em] uppercase text-warm-gray mt-2">
                  {u.label}
                </span>
              </div>
              {i < units.length - 1 && (
                <span className="font-serif text-3xl md:text-5xl text-blush font-light -mt-5">:</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
