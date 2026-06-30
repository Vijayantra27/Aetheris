"use client";

import { useState } from "react";

export default function useSpeech() {
  const [transcript, setTranscript] =
    useState("");

  function startListening() {
    setTranscript("Listening...");
  }

  function stopListening() {
    setTranscript("");
  }

  return {
    transcript,
    startListening,
    stopListening,
  };
}