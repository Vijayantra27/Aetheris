interface ErrorCardProps {
  message: string;
}

export default function ErrorCard({
  message,
}: ErrorCardProps) {
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-6">

      <h2 className="mb-2 text-xl font-bold text-red-600">
        Error
      </h2>

      <p className="text-red-500">
        {message}
      </p>

    </div>
  );
}