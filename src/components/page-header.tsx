export function PageHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <header className="mb-8">
      <h1 className="text-2xl font-semibold">{title}</h1>
      <p className="mt-1 text-slate-600">{description}</p>
    </header>
  );
}

export function ComingSoon({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-slate-600">
      <p className="font-medium text-slate-800">Hamarosan elkészül</p>
      <p className="mt-2">{children}</p>
    </div>
  );
}
