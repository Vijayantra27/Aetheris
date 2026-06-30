"use client";

import { useState } from "react";

export default function useAuth() {
  const [loading, setLoading] = useState(false);

  async function login(email: string, password: string) {
    setLoading(true);

    try {
      console.log(email, password);

      return true;
    } finally {
      setLoading(false);
    }
  }

  async function signup(
    name: string,
    email: string,
    password: string
  ) {
    setLoading(true);

    try {
      console.log(name, email, password);

      return true;
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem("token");
  }

  return {
    loading,
    login,
    signup,
    logout,
  };
}