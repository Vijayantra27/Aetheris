interface ContinueLearningProps {
  topic: string;
}

export default function ContinueLearning({
  topic,
}: ContinueLearningProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <h2 className="mb-4 text-xl font-semibold">
        Continue Learning
      </h2>

      <p className="mb-5 text-gray-600">
        {topic}
      </p>

      <button className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700">
        Resume Lesson
      </button>

    </div>
  );
}