"use client";
import { IoSearch, IoLogoGoogle } from "react-icons/io5";
import { FiFilter, FiUser, FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";

export default function StudentManagement() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Student Management</h1>
          <p className="text-sm text-gray-600">Manage and moderate student accounts</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-indigo-500 text-white rounded-xl font-semibold hover:bg-indigo-600 transition shadow-sm cursor-pointer">
          <FiPlus className="text-lg" />
          <span>Add Student</span>
        </button>
      </div>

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
        <button className="flex items-center gap-2 px-4 py-3 border border-gray-300 rounded-xl text-sm font-medium hover:bg-gray-50 transition cursor-pointer">
          <FiFilter /> Filter Status
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white">
            <tr>
              <th className="p-4 text-left font-semibold">Student Name</th>
              <th className="p-4 text-left font-semibold">Email Address</th>
              <th className="p-4 text-left font-semibold">Status</th>
              <th className="p-4 text-left font-semibold">Provider</th>
              <th className="p-4 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3].map((id) => (
              <tr key={id} className="border-b border-gray-100 hover:bg-gray-50 transition text-gray-600">
                <td className="p-4 font-medium text-gray-900 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                    <FiUser />
                  </div>
                  Budi Santoso {id}
                </td>
                <td className="p-4 text-sm">budi{id}.example@gmail.com</td>
                <td className="p-4">
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                    Active
                  </span>
                </td>
                <td className="p-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-50 text-red-600 rounded-lg text-[10px] font-bold uppercase tracking-wide">
                    <IoLogoGoogle /> Google
                  </span>
                </td>
                <td className="p-4 text-gray-600">
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-indigo-50 text-indigo-600 rounded-lg transition" title="Edit">
                      <FiEdit2 />
                    </button>
                    <button className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition" title="Delete">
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