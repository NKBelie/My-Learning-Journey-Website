interface TechnologyCardProps {
  name: string;
  description: string;
}

export default function TechnologyCard({ name, description }: TechnologyCardProps) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-500 hover:bg-white">
      <h3 className="text-lg font-semibold text-slate-900">{name}</h3>
      <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
    </article>
  );
}
