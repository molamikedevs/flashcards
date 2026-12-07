import { useState } from 'react';
import { Flashcard } from './components/Flashcard';
import { cards as initialCards } from './data/cards';

function App() {
  const [cards, setCards] = useState(initialCards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentCard = cards[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === cards.length - 1;
  const knownCount = cards.filter((card) => card.known).length;
  const isComplete = knownCount === cards.length;

  const updateCardKnown = (cardId: string, known: boolean) => {
    setCards((currentCards) =>
      currentCards.map((card) =>
        card.id === cardId ? { ...card, known } : card,
      ),
    );
    setCurrentIndex((index) => Math.min(index + 1, cards.length - 1));
  };

  const startAgain = () => {
    setCards((currentCards) =>
      currentCards.map((card) => ({ ...card, known: false })),
    );
    setCurrentIndex(0);
  };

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

        <section aria-label="Learning progress" className="mt-6 w-full">
          <p className="mb-2 text-center text-sm font-semibold text-slate-700">
            {knownCount} / {cards.length} known
          </p>
          <div
            role="progressbar"
            aria-label="Vocabulary cards known"
            aria-valuemin={0}
            aria-valuemax={cards.length}
            aria-valuenow={knownCount}
            aria-valuetext={`${knownCount} of ${cards.length} cards known`}
            className="h-3 w-full overflow-hidden rounded-full bg-slate-200"
          >
            <div
              className="h-full rounded-full bg-emerald-500 transition-[width] duration-300"
              style={{ width: `${(knownCount / cards.length) * 100}%` }}
            />
          </div>
        </section>

        {isComplete ? (
          <section className="mt-10 flex w-full flex-col items-center gap-5 rounded-3xl bg-white p-8 text-center shadow-lg ring-1 ring-slate-200">
            <p className="text-xl font-semibold text-slate-900">
              Well done! You know all {cards.length} words.
            </p>
            <button
              type="button"
              onClick={startAgain}
              className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
            >
              Start again
            </button>
          </section>
        ) : (
          <>
            <p className="mb-4 mt-6 text-sm font-medium text-slate-500">
              Card {currentIndex + 1} of {cards.length}
            </p>

            <Flashcard
              key={currentCard.id}
              card={currentCard}
              onMarkKnown={() => updateCardKnown(currentCard.id, true)}
              onNotYet={() => updateCardKnown(currentCard.id, false)}
            />

            <nav
              aria-label="Flashcard navigation"
              className="mt-8 flex w-full gap-3"
            >
              <button
                type="button"
                disabled={isFirst}
                onClick={() =>
                  setCurrentIndex((index) => Math.max(0, index - 1))
                }
                className="flex-1 rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
              >
                ← Previous
              </button>
              <button
                type="button"
                disabled={isLast}
                onClick={() =>
                  setCurrentIndex((index) =>
                    Math.min(cards.length - 1, index + 1),
                  )
                }
                className="flex-1 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next →
              </button>
            </nav>
          </>
        )}
      </div>
    </main>
  );
}

export default App;
