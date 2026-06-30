"use client";

import { useState } from "react";

export default function useLesson() {
  const [lesson, setLesson] = useState("");
  const [loading, setLoading] = useState(false);

  async function generateLesson(topic: string) {
    setLoading(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/lesson/generate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            topic,
          }),
        }
      );

      const data = await response.json();

      setLesson(JSON.stringify(data, null, 2));
    } finally {
      setLoading(false);
    }
  }

  return {
    lesson,
    loading,
    generateLesson,
  };
}