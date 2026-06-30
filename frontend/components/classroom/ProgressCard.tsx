interface ProgressCardProps {
  progress: number;
}

export default function ProgressCard({
  progress,
}: ProgressCardProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <h2 className="mb-4 text-xl font-semibold">
        Lesson Progress
      </h2>

      <div className="h-4 rounded-full bg-gray-200">

        <div
          style={{
            width: `${progress}%`,
          }}
          className="h-4 rounded-full bg-blue-600"
        />

      </div>

      <p className="mt-3 font-medium">
        {progress}% Completed
      </p>

    </div>
  );
}