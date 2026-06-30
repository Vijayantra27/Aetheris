export default function QuickActions() {
  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <h2 className="mb-5 text-xl font-semibold">
        Quick Actions
      </h2>

      <div className="grid gap-3">

        <button className="rounded-lg bg-blue-600 py-3 text-white hover:bg-blue-700">
          Start New Lesson
        </button>

        <button className="rounded-lg bg-green-600 py-3 text-white hover:bg-green-700">
          Continue Learning
        </button>

        <button className="rounded-lg bg-yellow-500 py-3 text-white hover:bg-yellow-600">
          View Progress
        </button>

      </div>

    </div>
  );
}