// app/loading.js
export default function Loading() {
  return (
    <div className="mx-auto max-w-4xl p-6">
      <div className="animate-pulse space-y-4 rounded-2xl border border-stone-200 bg-white p-6">
        <div className="h-6 w-1/3 rounded bg-stone-200" />
        <div className="h-4 w-2/3 rounded bg-stone-200" />
        <div className="grid gap-4 pt-2 md:grid-cols-2">
          <div className="h-32 rounded-xl bg-stone-100" />
          <div className="h-32 rounded-xl bg-stone-100" />
        </div>
      </div>
    </div>
  );
}
