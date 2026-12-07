import { useState } from 'react';
import type { Card } from '../types';

type FlashcardProps = {
  card: Card;
  onMarkKnown: () => void;
  onNotYet: () => void;
};

export function Flashcard({
  card,
  onMarkKnown,
  onNotYet,
}: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <button
        type="button"
        aria-pressed={isFlipped}
        onClick={() => setIsFlipped((flipped) => !flipped)}
        className="flip-scene group h-72 w-full cursor-pointer rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500"
      >
        <div className={`flip-card ${isFlipped ? 'is-flipped' : ''}`}>
          <div
            aria-hidden={isFlipped}
            className="flip-face flex flex-col items-center justify-between rounded-3xl bg-white p-8 shadow-xl ring-1 ring-slate-200 transition-shadow group-hover:shadow-2xl"
          >
            {card.known && (
              <span className="absolute right-4 top-4 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                Known
              </span>
            )}
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-600">
              Word
            </span>
            <span className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              {card.word}
            </span>
            <span className="text-sm text-slate-400">Tap to reveal</span>
          </div>

          <div
            aria-hidden={!isFlipped}
            className="flip-face flip-back flex flex-col items-center justify-between rounded-3xl bg-indigo-600 p-8 text-white shadow-xl"
          >
            {card.known && (
              <span className="absolute right-4 top-4 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                Known
              </span>
            )}
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest">
              Meaning
            </span>
            <div className="flex flex-col items-center gap-3">
              <p className="text-xl font-semibold leading-snug">{card.meaning}</p>
              <p className="text-sm italic text-indigo-100">
                &ldquo;{card.example}&rdquo;
              </p>
            </div>
            <span className="text-sm text-indigo-200">Tap to hide</span>
          </div>
        </div>
      </button>

      <div className="flex w-full gap-3">
        <button
          type="button"
          onClick={onMarkKnown}
          className="flex-1 rounded-xl bg-emerald-600 px-4 py-3 font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
        >
          I know it
        </button>
        <button
          type="button"
          onClick={onNotYet}
          className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
        >
          Not yet
        </button>
      </div>
    </div>
  );
}
