export default function BlogHeader() {
  return (
    <header className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-600">Learning blog</p>
      <h1 className="mt-2 text-3xl font-semibold text-slate-900">Insights from my development journey</h1>
      <p className="mt-3 max-w-2xl text-base text-slate-600">
        I document the lessons, experiments, and milestones that shape my path in frontend, backend, and mobile development.
      </p>
    </header>
  );
}
