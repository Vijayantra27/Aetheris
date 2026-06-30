interface MentorPanelProps {
  lesson: string;
}

export default function MentorPanel({
  lesson,
}: MentorPanelProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <div className="mb-6 flex items-center gap-4">

        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-600 text-3xl text-white">
          AI
        </div>

        <div>

          <h2 className="text-2xl font-bold">
            AI Mentor
          </h2>

          <p className="text-gray-500">
            Teaching Live
          </p>

        </div>

      </div>

      <div className="rounded-lg bg-gray-100 p-5">

        <p className="leading-8">
          {lesson || "Lesson will appear here..."}
        </p>

      </div>

    </div>
  );
}