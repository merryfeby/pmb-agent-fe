import { FiDownload, FiExternalLink, FiMessageSquare, FiCalendar } from "react-icons/fi";
import { IoSearch } from "react-icons/io5";

export default function ChatHistory() {
  const history = [
    { id: "C-101", user: "Budi Santoso", email: "budi_santoso", answer: "Pendaftaran gelombang 1 ditutup 30 Juni 2026.", time: "09:04 AM" },
    { id: "C-102", user: "Siti Aminah", email: "siti_aminah", answer: "Tentu! Tersedia beasiswa prestasi dan KIP-K.", time: "Yesterday" }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold ">Chat History</h1>
          <p className="text-sm text-gray-600">Monitor all agent interactions with users</p>
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex gap-4 items-center">
        <div className="relative flex-1 w-full md:max-w-md">
          <input
            type="text"
            placeholder="Search users by name or email..."
            className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition">
            <IoSearch className="text-lg" />
          </button>
        </div>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-4 text-left">User</th>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Timestamp</th>
              <th className="p-4 text-center">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {history.map((chat) => (
              <tr key={chat.id} className="hover:bg-gray-50 transition">
                <td className="p-4 font-semibold text-indigo-600">{chat.user}</td>
                <td className="p-4 font-semibold text-indigo-600">{chat.email}</td>
                <td className="p-4 text-gray-400 flex items-center gap-2">
                  <FiCalendar size={12} /> {chat.time}
                </td>
                <td className="p-4 text-center">
                  <button className="p-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition">
                    <FiExternalLink />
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

