interface EmptyStateProps {
  title: string;
  description: string;
}

export default function EmptyState({
  title,
  description,
}: EmptyStateProps) {
  return (
    <div className="rounded-xl border-2 border-dashed p-10 text-center">

      <h2 className="mb-3 text-2xl font-bold">
        {title}
      </h2>

      <p className="text-gray-500">
        {description}
      </p>

    </div>
  );
}