"use client";

import { Candidate } from "../page";
import CandidateCard from "./CandidateCard";

export default function CandidateList({
  candidates,
  onDelete,
}: {
  candidates: Candidate[];
  onDelete: (email: string) => void;
}) {
  if (candidates.length === 0) {
    return (
      <p className="text-center text-gray-500">
        No candidates added yet.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {candidates.map((candidate) => (
        <CandidateCard
          key={candidate.email}
          candidate={candidate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
