interface LessonTimelineProps {
  steps: string[];
}

export default function LessonTimeline({
  steps,
}: LessonTimelineProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <h2 className="mb-5 text-2xl font-semibold">
        Lesson Timeline
      </h2>

      <ol className="space-y-4">

        {steps.map((step, index) => (
          <li
            key={index}
            className="flex gap-4"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white">
              {index + 1}
            </div>

            <p>{step}</p>
          </li>
        ))}

      </ol>

    </div>
  );
}