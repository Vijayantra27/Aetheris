"use client";

import { useState } from "react";

export default function useSession() {
  const [active, setActive] =
    useState(false);

  function startSession() {
    setActive(true);
  }

  function endSession() {
    setActive(false);
  }

  return {
    active,
    startSession,
    endSession,
  };
}