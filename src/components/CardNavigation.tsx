export default function CardNavigation({
  isFirst,
  isLast,
  onNext,
  onPrevious,
}: CardNavigationProps) {
  return (
    <nav
      aria-label="Flashcard navigation"
      className="-mt-2 flex items-center justify-between"
    >
      <button
        type="button"
        disabled={isFirst}
        onClick={onPrevious}
        className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-white hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-indigo-500 disabled:cursor-not-allowed disabled:opacity-30"
      >
        ← Previous
      </button>
      <button
        type="button"
        disabled={isLast}
        onClick={onNext}
        className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-white hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-indigo-500 disabled:cursor-not-allowed disabled:opacity-30"
      >
        Next →
      </button>
    </nav>
  );
}
