"use client";

import { useState } from "react";

export default function LessonPage() {
  const [topic, setTopic] = useState("");
  const [lesson, setLesson] = useState("");

  const generateLesson = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/lesson/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic,
        }),
      });

      const data = await response.json();

      setLesson(JSON.stringify(data, null, 2));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <div className="mx-auto max-w-5xl">

        <h1 className="mb-8 text-4xl font-bold">
          Lesson Generator
        </h1>

        <div className="rounded-xl bg-white p-8 shadow">

          <label className="mb-3 block font-semibold">
            Enter Topic
          </label>

          <input
            type="text"
            placeholder="Machine Learning"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mb-5 w-full rounded-lg border p-4"
          />

          <button
            onClick={generateLesson}
            className="rounded-lg bg-blue-600 px-8 py-3 text-white hover:bg-blue-700"
          >
            Generate Lesson
          </button>

        </div>

        {lesson && (
          <div className="mt-8 rounded-xl bg-white p-8 shadow">

            <h2 className="mb-5 text-2xl font-semibold">
              Generated Lesson
            </h2>

            <pre className="overflow-x-auto whitespace-pre-wrap">
              {lesson}
            </pre>

          </div>
        )}

      </div>
    </main>
  );
}