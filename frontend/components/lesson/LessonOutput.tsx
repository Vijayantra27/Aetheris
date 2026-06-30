interface LessonOutputProps {
  lesson: string;
}

export default function LessonOutput({
  lesson,
}: LessonOutputProps) {
  return (
    <div className="rounded-xl bg-gray-100 p-5">

      <pre className="whitespace-pre-wrap">
        {lesson || "Generated lesson will appear here."}
      </pre>

    </div>
  );
}