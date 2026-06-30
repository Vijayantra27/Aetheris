interface ProgressOverviewProps {
  progress: number;
}

export default function ProgressOverview({
  progress,
}: ProgressOverviewProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <h2 className="mb-5 text-xl font-semibold">
        Overall Progress
      </h2>

      <div className="h-4 rounded-full bg-gray-200">

        <div
          style={{
            width: `${progress}%`,
          }}
          className="h-4 rounded-full bg-green-500"
        />

      </div>

      <p className="mt-3">
        {progress}% Completed
      </p>

    </div>
  );
}