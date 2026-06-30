"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        <Link
          href="/"
          className="text-2xl font-bold text-blue-600"
        >
          AI Mentor
        </Link>

        <div className="flex items-center gap-6">

          <Link
            href="/dashboard"
            className="font-medium hover:text-blue-600"
          >
            Dashboard
          </Link>

          <Link
            href="/classroom"
            className="font-medium hover:text-blue-600"
          >
            Classroom
          </Link>

          <Link
            href="/lesson"
            className="font-medium hover:text-blue-600"
          >
            Lessons
          </Link>

          <Link
            href="/login"
            className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
          >
            Login
          </Link>

        </div>

      </div>
    </nav>
  );
}