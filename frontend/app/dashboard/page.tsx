export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8">
          <h1 className="text-4xl font-bold">
            Welcome Back 👋
          </h1>

          <p className="mt-2 text-gray-600">
            Continue your learning journey.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">

          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="text-lg font-semibold">
              Current Lesson
            </h2>

            <p className="mt-4 text-gray-500">
              No lesson started yet.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="text-lg font-semibold">
              Learning Progress
            </h2>

            <p className="mt-4 text-gray-500">
              0% Completed
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="text-lg font-semibold">
              AI Mentor
            </h2>

            <p className="mt-4 text-gray-500">
              Ready to teach.
            </p>
          </div>

        </div>

        <div className="mt-8 rounded-xl bg-white p-8 shadow">

          <h2 className="mb-4 text-2xl font-semibold">
            Start Learning
          </h2>

          <input
            type="text"
            placeholder="Enter a topic..."
            className="w-full rounded-lg border border-gray-300 p-4 outline-none focus:border-blue-500"
          />

          <button
            className="mt-6 rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Start AI Mentor
          </button>

        </div>

      </div>
    </main>
  );
}