"use client";

import { useState } from "react";

export default function useVoice() {
  const [listening, setListening] =
    useState(false);

  function startVoice() {
    setListening(true);
  }

  function stopVoice() {
    setListening(false);
  }

  return {
    listening,
    startVoice,
    stopVoice,
  };
}