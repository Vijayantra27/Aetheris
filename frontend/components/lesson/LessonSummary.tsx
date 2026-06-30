interface LessonSummaryProps {
  summary: string;
}

export default function LessonSummary({
  summary,
}: LessonSummaryProps) {
  return (
    <div className="rounded-xl bg-green-50 p-6">

      <h2 className="mb-4 text-xl font-semibold">
        Lesson Summary
      </h2>

      <p>
        {summary}
      </p>

    </div>
  );
}