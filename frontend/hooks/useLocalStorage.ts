"use client";

import { useEffect, useState } from "react";

export default function useLocalStorage(
  key: string,
  initialValue: string
) {
  const [value, setValue] =
    useState(initialValue);

  useEffect(() => {
    const stored = localStorage.getItem(key);

    if (stored) {
      setValue(stored);
    }
  }, [key]);

  function save(newValue: string) {
    setValue(newValue);
    localStorage.setItem(key, newValue);
  }

  return [value, save] as const;
}