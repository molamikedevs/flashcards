export default function ProgressPanel({
  currentIndex,
  total,
  isComplete,
  progressPercent,
  knowCount,
}: ProgressPanelProps) {
  return (
    <section
      aria-label="Learning progress"
      className="rounded-2xl bg-white/70 p-4 shadow-sm ring-1 ring-slate-200"
    >
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium text-slate-500">
          {isComplete ? 'All done' : `Card ${currentIndex + 1} of ${total}`}
        </span>
        <span className="font-semibold text-emerald-700">
          {knowCount} / {total} known
        </span>
      </div>
      <div
        role="progressbar"
        aria-label="Vocabulary cards known"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={knowCount}
        aria-valuetext={`${knowCount} of ${total} cards known`}
        className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200"
      >
        <div
          className="h-full rounded-full bg-emerald-500 transition-[width] duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </section>
  );
}
