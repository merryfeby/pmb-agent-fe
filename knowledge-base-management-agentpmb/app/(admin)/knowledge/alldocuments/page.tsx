"use client"

import { useState, useEffect } from "react"
import { FiTrash2, FiEyeOff, FiEdit2 } from "react-icons/fi"
import { documentService } from "@/lib/api"
import Link from "next/link"

interface DocumentItem {
  id: number
  title: string
  type: string
  processing_status: string
  status: number
  uploaded: string
  file_size: string
}

export default function DocumentsPage() {
  const [docs, setDocs] = useState<DocumentItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState("All")
  const [statusFilter, setStatusFilter] = useState("All")
  const [processingFilter, setProcessingFilter] = useState("All")
  const [selectedDocs, setSelectedDocs] = useState<number[]>([])

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchDocuments()
    }, 500) 

    return () => clearTimeout(delayDebounceFn)
  }, [searchQuery, typeFilter, statusFilter, processingFilter])

  const fetchDocuments = async () => {
    try {
      setIsLoading(true)
      setError("")

      const response = await documentService.getAllDocuments(
        searchQuery, 
        typeFilter, 
        statusFilter, 
        processingFilter
      )
      
      setDocs(response.data || response) 
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan sistem.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSelectDoc = (id: number) => {
    setSelectedDocs(prev => 
      prev.includes(id) ? prev.filter(docId => docId !== id) : [...prev, id]
    )
  }

  const handleSelectAll = () => {
    if (selectedDocs.length === docs.length) {
      setSelectedDocs([])
    } else {
      setSelectedDocs(docs.map(doc => doc.id))
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">All Documents</h1>
          <p className="text-sm text-gray-600">Manage your knowledge base documents</p>
        </div>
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
        </div>
        
        <div className="flex flex-wrap md:flex-nowrap gap-3 w-full md:w-auto">
          <select 
            value={typeFilter} 
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:border-indigo-500 cursor-pointer">
            <option value="All">All Types</option>
            <option value="PDF">PDF</option>
            <option value="DOCX">DOCX</option>
            <option value="TXT">TXT</option>
            <option value="IMAGE">Image</option>
          </select>
          
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:border-indigo-500 cursor-pointer">
            <option value="All">All Status</option>
            <option value="1">Active</option>
            <option value="0">Inactive</option>
          </select>

          <select 
            value={processingFilter} 
            onChange={(e) => setProcessingFilter(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:border-indigo-500 cursor-pointer">
            <option value="All">All Processing</option>
            <option value="completed">Completed</option>
            <option value="processing">Processing</option>
            <option value="failed">Failed</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-600 border border-red-200 rounded-xl text-sm">
          {error}
        </div>
      )}

      {selectedDocs.length > 0 && (
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 flex items-center justify-between">
          <p className="text-sm font-medium text-indigo-900">
            {selectedDocs.length} document(s) selected
          </p>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition text-sm font-medium">
              <FiEyeOff className="inline mr-2" /> Hide
            </button>
            <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm font-medium">
              <FiTrash2 className="inline mr-2" /> Delete
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white">
            <tr>
              <th className="p-4 text-left w-12">
                <input 
                  type="checkbox"
                  checked={selectedDocs.length === docs.length && docs.length > 0}
                  onChange={handleSelectAll}
                  className="w-4 h-4 rounded cursor-pointer"
                />
              </th>
              <th className="p-4 text-left font-semibold">Title</th>
              <th className="p-4 text-left font-semibold">Type</th>
              <th className="p-4 text-left font-semibold">Status</th>
              <th className="p-4 text-left font-semibold">Processing Status</th>
              <th className="p-4 text-left font-semibold">Uploaded</th>
              <th className="p-4 text-left font-semibold">Size</th>
              <th className="p-4 text-left font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={8} className="p-12 text-center text-gray-500">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500 mx-auto mb-3"></div>
                  Loading...
                </td>
              </tr>
            ) : docs.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-12 text-center text-gray-500">
                  No documents found
                </td>
              </tr>
            ) : (
              docs.map((doc) => (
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
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs font-bold uppercase">
                      {doc.type}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      doc.status === 1 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    }`}>
                      {doc.status === 1 ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="p-4 font-medium text-gray-900">{doc.processing_status}</td>
                  <td className="p-4 text-gray-600">{doc.uploaded}</td>
                  <td className="p-4 text-gray-600 font-medium">{doc.file_size}</td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <Link 
                        href={`/knowledge/edit/${doc.id}`} 
                        className="p-2 hover:bg-indigo-50 text-indigo-600 rounded-lg transition flex items-center justify-center" 
                        title="Edit"
                      >
                        <FiEdit2 />
                      </Link>
                      <button className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition" title="Delete">
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}