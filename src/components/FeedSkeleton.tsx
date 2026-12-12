export function FeedSkeleton() {
  return (
    <div className="space-y-8 animate-pulse">
      {/* Hero skeleton */}
      <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="aspect-[16/10] bg-[var(--bg-elevated)] lg:col-span-7 lg:min-h-[340px]" />
          <div className="space-y-4 p-6 lg:col-span-5">
            <div className="h-4 w-1/2 rounded bg-[var(--bg-elevated)]" />
            <div className="h-8 w-full rounded bg-[var(--bg-elevated)]" />
            <div className="h-8 w-4/5 rounded bg-[var(--bg-elevated)]" />
            <div className="space-y-2 pt-2">
              <div className="h-3.5 w-full rounded bg-[var(--bg-elevated)]" />
              <div className="h-3.5 w-5/6 rounded bg-[var(--bg-elevated)]" />
              <div className="h-3.5 w-2/3 rounded bg-[var(--bg-elevated)]" />
            </div>
          </div>
        </div>
      </div>

      {/* Grid skeleton */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
          >
            <div className="aspect-[16/10] bg-[var(--bg-elevated)]" />
            <div className="space-y-3 p-4">
              <div className="h-3 w-1/3 rounded bg-[var(--bg-elevated)]" />
              <div className="h-5 w-full rounded bg-[var(--bg-elevated)]" />
              <div className="h-5 w-3/4 rounded bg-[var(--bg-elevated)]" />
              <div className="h-3 w-5/6 rounded bg-[var(--bg-elevated)]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
