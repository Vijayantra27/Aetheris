import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-indigo-700 py-28 text-white">

      <div className="mx-auto max-w-7xl px-6 text-center">

        <h1 className="text-6xl font-bold leading-tight">
          Learn with your own
          <br />
          AI Mentor
        </h1>

        <p className="mx-auto mt-8 max-w-3xl text-xl text-blue-100">
          Experience a live AI classroom where your mentor teaches,
          listens, answers doubts, and remembers your progress.
        </p>

        <div className="mt-10 flex justify-center gap-5">

          <Link
            href="/signup"
            className="rounded-xl bg-white px-8 py-4 font-semibold text-blue-600"
          >
            Get Started
          </Link>

          <Link
            href="/login"
            className="rounded-xl border border-white px-8 py-4"
          >
            Login
          </Link>

        </div>

      </div>

    </section>
  );
}