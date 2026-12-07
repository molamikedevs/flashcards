import { useState } from 'react';
import { AddCardForm } from './components/AddCardForm';
import { Flashcard } from './components/Flashcard';
import { Modal } from './components/Modal';
import { useFlashcards, type NewCard } from './hooks/useFlashcards';

function App() {
  const {
    currentCard,
    currentIndex,
    total,
    knownCount,
    progressPercent,
    isComplete,
    isFirst,
    isLast,
    goPrevious,
    goNext,
    markCurrent,
    startAgain,
    addCard,
  } = useFlashcards();
  const [isAdding, setIsAdding] = useState(false);

  const closeModal = () => setIsAdding(false);

  const handleAddCard = (card: NewCard) => {
    addCard(card);
    closeModal();
  };

  return (
    <main className="min-h-screen bg-linear-to-b from-indigo-50 via-slate-50 to-white px-4 py-8 text-slate-900 sm:py-12">
      <div className="mx-auto flex w-full max-w-md flex-col gap-6">
        <header className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
            English practice
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
            Vocabulary Flashcards
          </h1>
        </header>

        <section
          aria-label="Learning progress"
          className="rounded-2xl bg-white/70 p-4 shadow-sm ring-1 ring-slate-200"
        >
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-slate-500">
              {isComplete ? 'All done' : `Card ${currentIndex + 1} of ${total}`}
            </span>
            <span className="font-semibold text-emerald-700">
              {knownCount} / {total} known
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Vocabulary cards known"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={knownCount}
            aria-valuetext={`${knownCount} of ${total} cards known`}
            className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200"
          >
            <div
              className="h-full rounded-full bg-emerald-500 transition-[width] duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </section>

        {isComplete ? (
          <section className="flex flex-col items-center gap-4 rounded-3xl bg-white p-8 text-center shadow-xl ring-1 ring-slate-200">
            <span className="text-5xl" aria-hidden="true">
              🎉
            </span>
            <p className="text-xl font-semibold">
              Well done! You know all {total} words.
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
          currentCard && (
            <>
              <Flashcard
                key={currentCard.id}
                card={currentCard}
                onMarkKnown={() => markCurrent(true)}
                onNotYet={() => markCurrent(false)}
              />

              <nav
                aria-label="Flashcard navigation"
                className="-mt-2 flex items-center justify-between"
              >
                <button
                  type="button"
                  disabled={isFirst}
                  onClick={goPrevious}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-white hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-indigo-500 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  disabled={isLast}
                  onClick={goNext}
                  className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-white hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-indigo-500 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  Next →
                </button>
              </nav>
            </>
          )
        )}

        <button
          type="button"
          onClick={() => setIsAdding(true)}
          className="rounded-2xl border-2 border-dashed border-slate-300 px-5 py-4 font-semibold text-slate-600 transition hover:border-indigo-400 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
        >
          + Add your own word
        </button>
      </div>

      <Modal isOpen={isAdding} onClose={closeModal} label="Add a new word">
        <AddCardForm onAddCard={handleAddCard} onCancel={closeModal} />
      </Modal>
    </main>
  );
}

export default App;
