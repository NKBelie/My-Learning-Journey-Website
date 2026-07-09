export default function Loading() {
  return (
    <main className="flex flex-1 items-center justify-center bg-slate-50 px-4 py-20">
      <div className="flex flex-col items-center gap-3 rounded-3xl border border-slate-200 bg-white px-8 py-10 shadow-sm">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
        <p className="text-sm font-medium text-slate-600">Loading your page...</p>
      </div>
    </main>
  );
}
