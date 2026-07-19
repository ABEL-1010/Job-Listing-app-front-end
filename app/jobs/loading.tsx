export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-6 space-y-2">
        <div className="h-8 w-40 rounded-md bg-secondary" />
        <div className="h-4 w-56 rounded bg-secondary" />
      </div>
      <div className="h-14 w-full rounded-full bg-secondary" />
      <div className="mt-8 grid gap-8 lg:grid-cols-[240px_1fr]">
        <div className="hidden h-40 rounded-xl bg-secondary lg:block" />
        <div className="grid gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-40 rounded-xl bg-secondary" />
          ))}
        </div>
      </div>
    </div>
  );
}
