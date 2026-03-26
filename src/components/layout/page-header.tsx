interface PageHeaderProps {
  title: string;
  description?: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <section className="pt-32 pb-8">
      <h1 className="text-h1 font-semibold tracking-tight">{title}</h1>
      {description && (
        <p className="mt-4 max-w-2xl text-body-lg text-text-secondary">
          {description}
        </p>
      )}
    </section>
  );
}
