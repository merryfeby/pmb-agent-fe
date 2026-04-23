"use client";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  const docs = [
    { id: 1, title: "Brosur PMB", type: "PDF", date: "2026-03-25" },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-gray-600">
            Manage knowledge for AI Agent
          </p>
        </div>

        <button
          onClick={() => router.push("/dashboard/upload")}
          className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          + Upload
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="p-4 text-left">Title</th>
              <th>Type</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {docs.map((doc) => (
              <tr key={doc.id} className="border-t hover:bg-gray-50">
                <td className="p-4 font-medium">{doc.title}</td>
                <td>{doc.type}</td>
                <td>{doc.date}</td>
                <td>
                  <button className="text-red-500 hover:underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}