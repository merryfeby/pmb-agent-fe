"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function UploadPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [type, setType] = useState("PDF");

  const handleSubmit = () => {
    alert("Uploaded (dummy)");
    router.push("/dashboard");
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Upload Document</h1>
      <p className="text-sm text-gray-600 mb-6">
        Add new knowledge for AI Agent
      </p>

      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <input
          placeholder="Document Title"
          className="w-full px-4 py-3 rounded-lg bg-gray-100 border border-gray-200 text-sm mb-4"
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          className="w-full px-4 py-3 rounded-lg bg-gray-100 border border-gray-200 text-sm mb-4"
          onChange={(e) => setType(e.target.value)}
        >
          <option>PDF</option>
          <option>DOCX</option>
          <option>Image</option>
          <option>Text</option>
        </select>

        <button
          onClick={handleSubmit}
          className="w-full bg-indigo-500 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700"
        >
          Submit
        </button>

        <button
          onClick={() => router.push("/dashboard")}
          className="mt-3 w-full text-gray-500 text-sm"
        >
          ← Back to Dashboard
        </button>
      </div>
    </div>
  );
}