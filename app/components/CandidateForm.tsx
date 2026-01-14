"use client";

import { useState } from "react";
import { Candidate } from "../page";

export default function CandidateForm({
  onAdd,
}: {
  onAdd: (candidate: Candidate) => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !role) {
      alert("All fields are required");
      return;
    }
    onAdd({ name, email, role });
    setName("");
    setEmail("");
    setRole("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow-md"
    >
      <h2 className="text-xl font-semibold mb-4 text-gray-700">
        Add Candidate
      </h2>

      <input
        className="border p-2 w-full mb-3 rounded text-black"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="border p-2 w-full mb-3 rounded text-black"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <select
        className="border p-2 w-full mb-4 rounded text-black"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="">Select Role</option>
        <option value="Software Engineer">Software Engineer</option>
        <option value="Frontend Developer">Frontend Developer</option>
        <option value="Backend Developer">Backend Developer</option>
      </select>

      <button className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700">
        Add Candidate
      </button>
    </form>
  );
}
