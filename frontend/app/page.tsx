import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">

      {/* Hero Section */}

      <section className="mx-auto flex max-w-7xl flex-col items-center px-6 py-24 text-center">

        <h1 className="text-6xl font-extrabold leading-tight text-gray-900">
          Learn with your own
          <span className="text-blue-600"> AI Mentor</span>
        </h1>

        <p className="mt-8 max-w-3xl text-xl text-gray-600">
          AI Mentor Classroom is the world's first AI-powered classroom where
          students can attend live AI teaching sessions, ask doubts anytime,
          and continue learning just like with a real teacher.
        </p>

        <div className="mt-10 flex gap-6">

          <Link
            href="/signup"
            className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700"
          >
            Get Started
          </Link>

          <Link
            href="/login"
            className="rounded-xl border border-blue-600 px-8 py-4 font-semibold text-blue-600 transition hover:bg-blue-50"
          >
            Login
          </Link>

        </div>

      </section>

      {/* Features */}

      <section className="mx-auto grid max-w-7xl gap-8 px-6 pb-24 md:grid-cols-3">

        <div className="rounded-2xl bg-white p-8 shadow-lg">
          <div className="mb-4 text-4xl">🎓</div>

          <h2 className="mb-3 text-2xl font-bold">
            AI Classroom
          </h2>

          <p className="text-gray-600">
            Join an interactive AI classroom that teaches like a real teacher.
          </p>

        </div>

        <div className="rounded-2xl bg-white p-8 shadow-lg">
          <div className="mb-4 text-4xl">✋</div>

          <h2 className="mb-3 text-2xl font-bold">
            Raise Your Hand
          </h2>

          <p className="text-gray-600">
            Stop the lesson, ask your doubt by voice, and continue seamlessly.
          </p>

        </div>

        <div className="rounded-2xl bg-white p-8 shadow-lg">
          <div className="mb-4 text-4xl">🧠</div>

          <h2 className="mb-3 text-2xl font-bold">
            Personalized Learning
          </h2>

          <p className="text-gray-600">
            AI remembers your progress and adapts every lesson to your learning style.
          </p>

        </div>

      </section>

      {/* CTA */}

      <section className="bg-blue-600 py-20 text-center text-white">

        <h2 className="text-4xl font-bold">
          Ready to experience the future of learning?
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-lg text-blue-100">
          Start learning with an AI mentor that teaches, listens, and grows with you.
        </p>

        <Link
          href="/signup"
          className="mt-10 inline-block rounded-xl bg-white px-8 py-4 font-semibold text-blue-600 transition hover:bg-gray-100"
        >
          Start Learning
        </Link>

      </section>

    </main>
  );
}