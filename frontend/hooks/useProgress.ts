"use client";

import { useState } from "react";

export default function useProgress() {
  const [progress, setProgress] =
    useState(0);

  function updateProgress(value: number) {
    setProgress(value);
  }

  return {
    progress,
    updateProgress,
  };
}