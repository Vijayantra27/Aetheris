import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-blue-600 py-24 text-center text-white">

      <h2 className="text-5xl font-bold">
        Ready to Start Learning?
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-xl text-blue-100">
        Join thousands of students learning with AI Mentor Classroom.
      </p>

      <Link
        href="/signup"
        className="mt-10 inline-block rounded-xl bg-white px-8 py-4 font-semibold text-blue-600"
      >
        Create Free Account
      </Link>

    </section>
  );
}