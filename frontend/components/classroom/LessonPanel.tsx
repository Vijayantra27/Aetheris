interface LessonPanelProps {
  topic: string;
}

export default function LessonPanel({
  topic,
}: LessonPanelProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <h2 className="mb-4 text-xl font-semibold">
        Current Lesson
      </h2>

      <p className="text-gray-600">
        {topic || "Waiting for lesson..."}
      </p>

    </div>
  );
}