"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "ulica-countdown-deadline-104d";
const INITIAL_OFFSET_MS = 104 * 24 * 60 * 60 * 1000;

const COUNTDOWN_TITLE =
  "\u041f\u0440\u0438\u0441\u043e\u0435\u0434\u0438\u043d\u044f\u0439\u0442\u0435\u0441\u044c \u043a \u043f\u0440\u043e\u0435\u043a\u0442\u0443 \u0423\u043b\u0438\u0446\u0430 \u0447\u0435\u0440\u0435\u0437:";

const COUNTDOWN_SUBTITLE =
  "\u0423\u0441\u043f\u0435\u0439 \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0438\u0442\u044c\u0441\u044f \u043d\u0430 \u043e\u0441\u043e\u0431\u044b\u0445 \u0443\u0441\u043b\u043e\u0432\u0438\u044f\u0445!!!";

const COUNTDOWN_EXPIRED =
  "\u041e\u0441\u0442\u0430\u0432\u044c\u0442\u0435 \u0437\u0430\u044f\u0432\u043a\u0443, \u0447\u0442\u043e\u0431\u044b \u0443\u0437\u043d\u0430\u0442\u044c \u0443\u0441\u043b\u043e\u0432\u0438\u044f \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0435\u043d\u0438\u044f";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function readOrCreateDeadline(): number {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    const parsed = Number(stored);
    if (!Number.isNaN(parsed)) return parsed;
  }

  const deadline = Date.now() + INITIAL_OFFSET_MS;
  localStorage.setItem(STORAGE_KEY, String(deadline));
  return deadline;
}

function calcTimeLeft(deadline: number): TimeLeft | null {
  const diff = deadline - Date.now();
  if (diff <= 0) return null;

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    const deadline = readOrCreateDeadline();

    const tick = () => {
      const left = calcTimeLeft(deadline);
      if (left === null) {
        setExpired(true);
        setTimeLeft(null);
      } else {
        setTimeLeft(left);
      }
    };

    const interval = setInterval(tick, 1000);
    const immediate = window.setTimeout(tick, 0);

    return () => {
      clearInterval(interval);
      clearTimeout(immediate);
    };
  }, []);

  return (
    <section
      id="countdown"
      className="relative overflow-hidden bg-gradient-to-br from-ink via-ink-soft to-purple py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,45,138,0.18),transparent_55%)]" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <p className="text-lg text-white/80 sm:text-xl">{COUNTDOWN_TITLE}</p>

        {!expired && timeLeft === null ? (
          <div className="mx-auto mt-12 h-[5.5rem] w-72 max-w-full animate-pulse rounded-2xl bg-white/10 sm:w-80" />
        ) : expired ? (
          <p className="mt-10 text-2xl font-semibold text-white sm:text-3xl">
            {COUNTDOWN_EXPIRED}
          </p>
        ) : timeLeft ? (
          <div className="mt-12 flex items-center justify-center gap-2 sm:gap-4">
            <TimerUnit value={String(timeLeft.days).padStart(2, "0")} />
            <TimerSeparator />
            <TimerUnit value={pad(timeLeft.hours)} />
            <TimerSeparator />
            <TimerUnit value={pad(timeLeft.minutes)} />
            <TimerSeparator />
            <TimerUnit value={pad(timeLeft.seconds)} />
          </div>
        ) : null}

        <p className="mt-10 text-base font-medium text-pink-soft sm:text-lg">
          {COUNTDOWN_SUBTITLE}
        </p>
      </div>
    </section>
  );
}

function TimerUnit({ value }: { value: string }) {
  return (
    <div className="flex min-w-[3.25rem] items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-4 backdrop-blur-sm sm:min-w-[4.25rem] sm:px-5 sm:py-5 lg:min-w-[5rem] lg:px-6 lg:py-6">
      <span className="text-4xl font-semibold tabular-nums tracking-tight text-white sm:text-5xl lg:text-6xl">
        {value}
      </span>
    </div>
  );
}

function TimerSeparator() {
  return (
    <span
      className="pb-1 text-3xl font-light leading-none text-white/35 sm:pb-2 sm:text-4xl lg:text-5xl"
      aria-hidden
    >
      :
    </span>
  );
}
