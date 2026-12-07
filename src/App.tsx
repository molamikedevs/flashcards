import { useState } from 'react';
import AddCardForm from './components/AddCardForm';
import CardNavigation from './components/CardNavigation';
import CompletionScreen from './components/CompletionScreen';
import Flashcard from './components/Flashcard';
import Modal from './components/Modal';
import ProgressPanel from './components/ProgressPanel';
import { useFlashcards } from './hooks/useFlashcards';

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

        <ProgressPanel
          currentIndex={currentIndex}
          total={total}
          isComplete={isComplete}
          progressPercent={progressPercent}
          knowCount={knownCount}
        />

        {isComplete ? (
          <CompletionScreen total={total} onStartAgain={startAgain} />
        ) : (
          currentCard && (
            <>
              <Flashcard
                key={currentCard.id}
                card={currentCard}
                onMarkKnown={() => markCurrent(true)}
                onNotYet={() => markCurrent(false)}
              />

              <CardNavigation
                isFirst={isFirst}
                isLast={isLast}
                onNext={goNext}
                onPrevious={goPrevious}
              />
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
