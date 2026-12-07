export default function CompletionScreen({
  total,
  onStartAgain,
}: {
  total: number;
  onStartAgain: () => void;
}) {
  return (
    <section className="flex flex-col items-center gap-4 rounded-3xl bg-white p-8 text-center shadow-xl ring-1 ring-slate-200">
      <span className="text-5xl" aria-hidden="true">
        🎉
      </span>
      <p className="text-xl font-semibold">
        Well done! You know all {total} words.
      </p>
      <button
        type="button"
        onClick={onStartAgain}
        className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
      >
        Start again
      </button>
    </section>
  );
}
