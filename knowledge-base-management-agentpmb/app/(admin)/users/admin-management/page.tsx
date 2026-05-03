"use client";
import { IoSearch } from "react-icons/io5";
import { FiPlus, FiEdit2, FiTrash2, FiShield } from "react-icons/fi";

export default function AdminManagement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Admin Management</h1>
          <p className="text-sm text-gray-600">Manage staff accounts and system permissions</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-indigo-500 text-white rounded-xl font-semibold hover:bg-indigo-600 transition shadow-sm cursor-pointer">
          <FiPlus className="text-lg" />
          <span>Add New Admin</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex gap-4 items-center">
        <div className="relative flex-1 w-full md:max-w-md">
          <input
            type="text"
            placeholder="Search admin by username..."
            className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition">
            <IoSearch className="text-lg" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white">
            <tr>
              <th className="p-4 text-left font-semibold">Admin Username</th>
              <th className="p-4 text-left font-semibold">Email</th>
              <th className="p-4 text-left font-semibold">Status</th>
              <th className="p-4 text-left font-semibold">Role Level</th>
              <th className="p-4 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3].map((id) => (
              <tr key={id} className="border-b border-gray-100 hover:bg-gray-50 transition text-gray-600">
                <td className="p-4 font-medium text-gray-900 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100">
                    <FiShield size={16} />
                  </div>
                  Admin_IT_{id}
                </td>
                <td className="p-4 text-sm">admin{id}@univ.ac.id</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    id === 3 
                      ? "bg-red-100 text-red-700" 
                      : "bg-green-100 text-green-700"
                  }`}>
                    {id === 3 ? "Inactive" : "Active"}
                  </span>
                </td>
                <td className="p-4">
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-lg text-xs font-bold uppercase tracking-wider">
                    Admin
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-indigo-50 text-indigo-600 rounded-lg transition cursor-pointer" title="Edit">
                      <FiEdit2 />
                    </button>
                    <button className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition cursor-pointer" title="Delete">
                      <FiTrash2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}