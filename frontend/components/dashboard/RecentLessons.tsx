interface RecentLessonsProps {
  lessons: string[];
}

export default function RecentLessons({
  lessons,
}: RecentLessonsProps) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <h2 className="mb-5 text-xl font-semibold">
        Recent Lessons
      </h2>

      <ul className="space-y-3">

        {lessons.map((lesson) => (
          <li
            key={lesson}
            className="rounded-lg bg-gray-100 p-3"
          >
            {lesson}
          </li>
        ))}

      </ul>

    </div>
  );
}