"use client";
import { useState } from "react";
import { IoSearch, IoLogoGoogle } from "react-icons/io5";
import { 
  FiEdit2, 
  FiTrash2, 
  FiMail, 
  FiEye, 
  FiEyeOff 
} from "react-icons/fi"; // FiUser dihapus karena tidak dipakai lagi

// Data Dummy
const initialUsers = [
  { id: 1, name: "Budi Santoso", username: "budisant", email: "budi.santoso@gmail.com", status: "Active", provider: "Google" },
  { id: 2, name: "Siti Aminah", username: "sitiamin", email: "siti.aminah@outlook.com", status: "Inactive", provider: "Email" },
  { id: 3, name: "Andi Wijaya", username: "andiwij", email: "andi.wijaya@istts.ac.id", status: "Active", provider: "Email" },
  { id: 4, name: "Rina Permata", username: "rinapermata", email: "rina.p@gmail.com", status: "Active", provider: "Google" },
];

export default function UserManagement() {
  const [users, setUsers] = useState(initialUsers);

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">User Management</h1>
          <p className="text-sm text-gray-600">Manage and moderate user accounts</p>
        </div>
      </div>

      {/* Search Bar Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <input
            type="text"
            placeholder="Search by name or email..."
            className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition">
            <IoSearch className="text-lg" />
          </button>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Teks dikembalikan ke text-sm */}
        <table className="w-full text-sm">
          <thead className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white">
            <tr>
              {/* Padding header dikembalikan ke normal p-4 */}
              <th className="p-4 text-left font-semibold">Name</th>
              <th className="p-4 text-left font-semibold">Username</th>
              <th className="p-4 text-left font-semibold">Email Address</th>
              <th className="p-4 text-left font-semibold">Status</th>
              <th className="p-4 text-left font-semibold">Provider</th>
              <th className="p-4 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50 transition text-gray-600">
                
                {/* Padding dikembalikan ke p-4, foto profil dihilangkan */}
                <td className="p-4 font-medium text-gray-900">
                  {user.name}
                </td>

                <td className="p-4 text-sm">{user.username}</td>
                <td className="p-4 text-sm">{user.email}</td>

                {/* Status Badge - Padding normal px-3 py-1 */}
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    user.status === "Active" 
                      ? "bg-green-100 text-green-700" 
                      : "bg-red-100 text-red-700"
                  }`}>
                    {user.status}
                  </span>
                </td>

                {/* Provider Badge - Padding normal px-3 py-1 */}
                <td className="p-4">
                  {user.provider === "Google" ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 text-red-600 rounded-lg text-[10px] font-bold uppercase tracking-wide">
                      <IoLogoGoogle size={14} /> Google
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-bold uppercase tracking-wide border border-blue-100">
                      <FiMail size={14} /> Email
                    </span>
                  )}
                </td>

                {/* Actions - Padding dikembalikan ke p-2, tapi icon dikecilkan jadi size={14} */}
                <td className="p-4">
                  <div className="flex gap-2">
                    
                    
                    {user.status === "Active" ? (
                      <button className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition" title="Deactivate">
                        <FiEyeOff size={14} />
                      </button>
                    ) : (
                      <button className="p-2 hover:bg-green-50 text-green-600 rounded-lg transition" title="Activate">
                        <FiEye size={14} />
                      </button>
                    )}

                    <button className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition" title="Delete">
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {users.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-gray-500">No users found</p>
          </div>
        )}
      </div>
    </div>
  );
}