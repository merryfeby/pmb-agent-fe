"use client";
import { useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import { IoSearch } from "react-icons/io5";

export default function DashboardPage() {
  const router = useRouter();

 const docs = [
    { id: 1, title: "Brosur PMB", type: "PDF", status: "Active", date: "2026-03-25" },
    { id: 2, title: "Biaya Kuliah", type: "DOCX", status: "Inactive", date: "2026-03-20" },
    { id: 3, title: "FAQ", type: "TXT", status: "Active", date: "2026-03-18" },
  ];

  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [syncFilter, setSyncFilter] = useState("All");

 const filteredDocs = useMemo(() => {
    return docs.filter((doc) => {
      const matchSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchType = typeFilter === "All" || doc.type === typeFilter;
      const matchStatus = statusFilter === "All" || doc.status === statusFilter;
    });
  }, [searchQuery, typeFilter, statusFilter, syncFilter]);


  const total = docs.length;
  const active = docs.filter((d) => d.status === "Active").length;
  const inactive = docs.filter((d) => d.status === "Inactive").length;

  return (
    <div>
      <div className="flex mb-6">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-gray-600">
            Manage knowledge for AI Agent
          </p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-sm text-gray-500">Total Source</p>
          <h2 className="text-2xl font-bold">{total}</h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-sm text-gray-500">Active</p>
          <h2 className="text-2xl font-bold text-green-500">{active}</h2>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-sm text-gray-500">Inactive</p>
          <h2 className="text-2xl font-bold text-red-500">{inactive}</h2>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-1/3">
          <input
            type="text"
            placeholder="Search documents..."
            className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
          />
          <button className="absolute right-1 top-1 bottom-1 px-4 bg-indigo-500 text-xs text-white font-semibold
           rounded-lg hover:bg-indigo-600 transition-all cursor-pointer"><IoSearch className="text-sm"/></button>
        </div>
        <div className="flex w-full md:w-auto gap-3 overflow-x-auto pb-2 md:pb-0">
          <select 
            value={typeFilter} 
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:border-indigo-500 cursor-pointer">
            <option value="All">All Types</option>
            <option value="PDF">PDF</option>
            <option value="IMG">Image</option>
            <option value="TXT">TXT</option>
            <option value="DOCX">DOCX</option>
          </select>
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:border-indigo-500 cursor-pointer">
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>
      
      <div className="bg-white rounded-2xl shadow-lg  overflow-hidden">
        <table className="w-full text-xs text-left">
          <thead className="bg-indigo-500 text-white">
            <tr>
              <th className="p-4">Title</th>
              <th className="p-4">Type</th>
              <th className="p-4">Status</th>
              <th className="p-4">Uploaded</th>
              <th className="p-4">Updated</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {docs.map((doc) => (
              <tr key={doc.id} className="border-t-2 border-gray-200 hover:bg-gray-50">
                <td className="p-4 font-medium">{doc.title}</td>
                <td className="p-4">{doc.type}</td>
                <td className="p-4">
                  <div className={`w-fit  text-xs font-semibold py-1 px-4 rounded-xl ${doc.status === "Active" ? "bg-green-100 text-green-500" : "bg-red-100 text-red-500" }`}>{doc.status}</div>
                </td>
                <td className="p-4">{doc.date}</td>
                <td className="p-4">{doc.date}</td>
                <td className="p-4 space-x-4 space-y-2 lg:space-y-0">
                  <button className="px-4 py-1 cursor-pointer border-2 border-gray-300 rounded-lg text-gray-500 p-2 font-semibold transition-all hover:bg-green-500 hover:border-green-500 hover:text-white">View</button>
                  <button className="px-4 py-1 cursor-pointer border-2 border-gray-300 rounded-lg text-gray-500 p-2 font-semibold ransition-all hover:bg-blue-500 hover:border-blue-500 hover:text-white">Hide</button>
                  <button className="px-4 py-1 cursor-pointer border-2 border-gray-300 rounded-lg text-gray-500 p-2 font-semibold -all hover:bg-red-500 hover:border-red-500 hover:text-white">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
