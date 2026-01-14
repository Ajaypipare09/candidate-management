"use client";

import { useEffect, useState } from "react";
import CandidateForm from "./components/CandidateForm";
import CandidateList from "./components/CandidateList";

export interface Candidate {
  name: string;
  email: string;
  role: string;
}

export default function HomePage() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);

  // Load from localStorage (once)
  useEffect(() => {
    const stored = localStorage.getItem("candidates");
    if (stored) {
      setCandidates(JSON.parse(stored));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("candidates", JSON.stringify(candidates));
  }, [candidates]);

  const addCandidate = (candidate: Candidate) => {
    const exists = candidates.some(
      (c) => c.email === candidate.email
    );
    if (exists) {
      alert("Candidate with this email already exists");
      return;
    }
    setCandidates((prev) => [...prev, candidate]);
  };

  const deleteCandidate = (email: string) => {
    setCandidates((prev) =>
      prev.filter((c) => c.email !== email)
    );
  };

  return (
    <div className="space-y-6">
      <CandidateForm onAdd={addCandidate} />
      <CandidateList
        candidates={candidates}
        onDelete={deleteCandidate}
      />
    </div>
  );
}
