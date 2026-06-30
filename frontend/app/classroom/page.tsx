"use client";

import { useState } from "react";

export default function ClassroomPage() {
  const [topic, setTopic] = useState("");
  const [lessonStarted, setLessonStarted] = useState(false);

  const startLesson = () => {
    setLessonStarted(true);
  };

  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-7xl">

        {/* Header */}

        <div className="mb-6 flex items-center justify-between">

          <div>
            <h1 className="text-3xl font-bold">
              AI Mentor Classroom
            </h1>

            <p className="text-gray-600">
              Learn interactively with your personal AI mentor.
            </p>
          </div>

          <button className="rounded-lg bg-red-500 px-5 py-2 text-white hover:bg-red-600">
            End Session
          </button>

        </div>

        {/* Main Grid */}

        <div className="grid gap-6 lg:grid-cols-3">

          {/* AI Mentor */}

          <div className="rounded-xl bg-white p-6 shadow lg:col-span-2">

            <h2 className="mb-4 text-xl font-semibold">
              AI Mentor
            </h2>

            {!lessonStarted ? (

              <div>

                <input
                  type="text"
                  placeholder="Enter topic..."
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mb-4 w-full rounded-lg border p-3"
                />

                <button
                  onClick={startLesson}
                  className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
                >
                  Start Lesson
                </button>

              </div>

            ) : (

              <div className="space-y-5">

                <div className="rounded-lg bg-blue-50 p-5">

                  <h3 className="font-semibold">
                    Current Topic
                  </h3>

                  <p className="mt-2">
                    {topic}
                  </p>

                </div>

                <div className="rounded-lg bg-gray-100 p-5">

                  <h3 className="font-semibold">
                    AI Teaching Area
                  </h3>

                  <p className="mt-2 text-gray-600">
                    The AI Mentor will begin teaching here...
                  </p>

                </div>

              </div>

            )}

          </div>

          {/* Sidebar */}

          <div className="space-y-5">

            {/* Raise Hand */}

            <div className="rounded-xl bg-white p-5 shadow">

              <h3 className="mb-4 text-lg font-semibold">
                Student Controls
              </h3>

              <button className="mb-3 w-full rounded-lg bg-yellow-500 py-3 font-semibold text-white hover:bg-yellow-600">
                ✋ I Have a Doubt
              </button>

              <button className="w-full rounded-lg bg-green-600 py-3 font-semibold text-white hover:bg-green-700">
                🎤 Speak
              </button>

            </div>

            {/* Progress */}

            <div className="rounded-xl bg-white p-5 shadow">

              <h3 className="mb-3 text-lg font-semibold">
                Lesson Progress
              </h3>

              <div className="h-3 rounded-full bg-gray-200">

                <div className="h-3 w-1/4 rounded-full bg-blue-600"></div>

              </div>

              <p className="mt-3 text-sm text-gray-600">
                25% Completed
              </p>

            </div>

            {/* Notes */}

            <div className="rounded-xl bg-white p-5 shadow">

              <h3 className="mb-3 text-lg font-semibold">
                Notes
              </h3>

              <textarea
                className="h-40 w-full rounded-lg border p-3"
                placeholder="Write your notes..."
              ></textarea>

            </div>

          </div>

        </div>

      </div>
    </main>
  );
}