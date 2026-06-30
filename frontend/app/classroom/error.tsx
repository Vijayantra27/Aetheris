"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {

  return (
    <div className="flex min-h-screen items-center justify-center">

      <div className="rounded-xl bg-white p-10 shadow">

        <h1 className="mb-4 text-3xl font-bold text-red-600">
          Something went wrong!
        </h1>

        <p className="mb-6 text-gray-600">
          {error.message}
        </p>

        <button
          onClick={reset}
          className="rounded-lg bg-blue-600 px-6 py-3 text-white"
        >
          Try Again
        </button>

      </div>

    </div>
  );
}