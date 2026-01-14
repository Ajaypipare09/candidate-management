"use client";

import { Candidate } from "../page";

export default function CandidateCard({
  candidate,
  onDelete,
}: {
  candidate: Candidate;
  onDelete: (email: string) => void;
}) {
  return (
    <div className="bg-white p-4 rounded-lg shadow flex justify-between items-center">
      <div>
        <p className="font-semibold text-gray-800">
          {candidate.name}
        </p>
        <p className="text-gray-600">{candidate.email}</p>
        <p className="text-sm text-gray-500">
          {candidate.role}
        </p>
      </div>

      <button
        onClick={() => onDelete(candidate.email)}
        className="text-red-600 hover:underline"
      >
        Delete
      </button>
    </div>
  );
}
