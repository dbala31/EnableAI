interface DataSource {
  name: string;
}

interface DataSourceGridProps {
  sources: DataSource[];
}

export function DataSourceGrid({ sources }: DataSourceGridProps) {
  return (
    <section className="py-20">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {sources.map((source) => (
          <div
            key={source.name}
            className="rounded-md border border-border bg-surface/50 p-3 text-sm text-text-secondary"
          >
            {source.name}
          </div>
        ))}
      </div>
    </section>
  );
}
