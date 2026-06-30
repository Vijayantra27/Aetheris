"use client";

import { useState } from "react";

import AuthButton from "./AuthButton";
import AuthCard from "./AuthCard";
import AuthInput from "./AuthInput";

export default function SignupForm() {
  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] =
    useState("");

  function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    console.log({
      name,
      email,
      password,
    });
  }

  return (
    <AuthCard
      title="Create Account 🚀"
      subtitle="Start learning with AI Mentor."
    >
      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <AuthInput
          label="Full Name"
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <AuthInput
          label="Email"
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <AuthInput
          label="Password"
          type="password"
          placeholder="Create password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <AuthButton text="Create Account" />
      </form>
    </AuthCard>
  );
}