"use client";
import { useState, useMemo } from "react";
import { IoSearch } from "react-icons/io5";
import { FiDownload, FiTrash2, FiEye, FiEyeOff, FiEdit2, FiPlus } from "react-icons/fi";

export default function DocumentsPage() {
  const [docs, setDocs] = useState([
    { 
      id: 1, 
      title: "Brosur PMB 2026", 
      type: "PDF", 
      status: "Active", 
      uploaded: "2026-03-25",
      updated: "2026-03-25",
      size: "2.4 MB",
    },
    { 
      id: 2, 
      title: "Biaya Kuliah 2026", 
      type: "DOCX", 
      status: "Inactive", 
      uploaded: "2026-03-20",
      updated: "2026-03-22",
      size: "156 KB",
    },
    { 
      id: 3, 
      title: "FAQ Umum", 
      type: "TXT", 
      status: "Active", 
      uploaded: "2026-03-18",
      updated: "2026-03-24",
      size: "45 KB",
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedDocs, setSelectedDocs] = useState<number[]>([]);

  const filteredDocs = useMemo(() => {
    return docs.filter((doc) => {
      const matchSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchType = typeFilter === "All" || doc.type === typeFilter;
      const matchStatus = statusFilter === "All" || doc.status === statusFilter;
      return matchSearch && matchType && matchStatus;
    });
  }, [docs, searchQuery, typeFilter, statusFilter]);

  const handleSelectDoc = (id: number) => {
    setSelectedDocs(prev => 
      prev.includes(id) ? prev.filter(docId => docId !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedDocs.length === filteredDocs.length) {
      setSelectedDocs([]);
    } else {
      setSelectedDocs(filteredDocs.map(doc => doc.id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">All Documents</h1>
          <p className="text-sm text-gray-600">Manage your knowledge base documents</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-indigo-500 text-white rounded-xl font-semibold hover:bg-indigo-600 transition shadow-sm cursor-pointer">
          <FiPlus className="text-lg" />
          <span>Upload Document</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <input
            type="text"
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition">
            <IoSearch className="text-lg" />
          </button>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <select 
            value={typeFilter} 
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 cursor-pointer">
            <option value="All">All Types</option>
            <option value="PDF">PDF</option>
            <option value="DOCX">DOCX</option>
            <option value="TXT">TXT</option>
            <option value="IMAGE">Image</option>
            <option value="EXCEL">Excel</option>
          </select>
          
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 cursor-pointer">
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      {selectedDocs.length > 0 && (
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 flex items-center justify-between">
          <p className="text-sm font-medium text-indigo-900">
            {selectedDocs.length} document(s) selected
          </p>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition text-sm font-medium">
              <FiEyeOff className="inline mr-2" />
              Hide
            </button>
            <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm font-medium">
              <FiTrash2 className="inline mr-2" />
              Delete
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white">
            <tr>
              <th className="p-4 text-left">
                <input 
                  type="checkbox"
                  checked={selectedDocs.length === filteredDocs.length && filteredDocs.length > 0}
                  onChange={handleSelectAll}
                  className="w-4 h-4 rounded cursor-pointer"
                />
              </th>
              <th className="p-4 text-left font-semibold">Title</th>
              <th className="p-4 text-left font-semibold">Type</th>
              <th className="p-4 text-left font-semibold">Status</th>
              <th className="p-4 text-left font-semibold">Uploaded</th>
              <th className="p-4 text-left font-semibold">Size</th>
              <th className="p-4 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredDocs.map((doc) => (
              <tr key={doc.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                <td className="p-4">
                  <input 
                    type="checkbox"
                    checked={selectedDocs.includes(doc.id)}
                    onChange={() => handleSelectDoc(doc.id)}
                    className="w-4 h-4 rounded cursor-pointer"
                  />
                </td>
                <td className="p-4 font-medium text-gray-900">{doc.title}</td>
                <td className="p-4">
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs font-medium">
                    {doc.type}
                  </span>
                </td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    doc.status === "Active" 
                      ? "bg-green-100 text-green-700" 
                      : "bg-red-100 text-red-700"
                  }`}>
                    {doc.status}
                  </span>
                </td>
                <td className="p-4 text-gray-600">{doc.uploaded}</td>
                <td className="p-4 text-gray-600">{doc.size}</td>
                <td className="p-4">
                  <div className="flex gap-2">
                    {/* Icon Edit Baru Ditambahkan di Sini */}
                    <button className="p-2 hover:bg-indigo-50 text-indigo-600 rounded-lg transition" title="Edit">
                      <FiEdit2 />
                    </button>
                    <button className="p-2 hover:bg-green-50 text-green-600 rounded-lg transition" title="View">
                      <FiEye />
                    </button>
                    <button className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition" title="Toggle Status">
                      <FiEyeOff />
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

        {filteredDocs.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-gray-500">No documents found</p>
          </div>
        )}
      </div>
    </div>
  );
}