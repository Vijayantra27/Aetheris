"use client";

import { useState } from "react";

export default function NotesPanel() {
  const [notes, setNotes] = useState("");

  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <h2 className="mb-4 text-xl font-semibold">
        My Notes
      </h2>

      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Write notes..."
        className="h-56 w-full rounded-lg border p-4"
      />

    </div>
  );
}