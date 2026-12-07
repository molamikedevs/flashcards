import { useState } from 'react';
import { Flashcard } from './components/Flashcard';
import { cards } from './data/cards';

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentCard = cards[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === cards.length - 1;

  return (
    <main className="min-h-screen bg-linear-to-b from-indigo-50 via-slate-50 to-white px-4 py-10 text-slate-900 sm:py-16">
      <div className="mx-auto flex w-full max-w-md flex-col items-center">
        <header className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
            English practice
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Vocabulary Flashcards
          </h1>
        </header>

        <p className="mb-4 text-sm font-medium text-slate-500">
          Card {currentIndex + 1} of {cards.length}
        </p>

        <Flashcard key={currentCard.id} card={currentCard} />

        <nav
          aria-label="Flashcard navigation"
          className="mt-8 flex w-full gap-3"
        >
          <button
            type="button"
            disabled={isFirst}
            onClick={() => setCurrentIndex((index) => Math.max(0, index - 1))}
            className="flex-1 rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            ← Previous
          </button>
          <button
            type="button"
            disabled={isLast}
            onClick={() =>
              setCurrentIndex((index) => Math.min(cards.length - 1, index + 1))
            }
            className="flex-1 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next →
          </button>
        </nav>
      </div>
    </main>
  );
}

export default App;
