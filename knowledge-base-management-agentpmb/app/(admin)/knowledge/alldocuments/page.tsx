"use client"

import { useState, useEffect } from "react"
import { FiTrash2, FiEdit2, FiChevronLeft, FiChevronRight } from "react-icons/fi"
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

  // Filter States
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState("All")
  const [statusFilter, setStatusFilter] = useState("All")
  const [processingFilter, setProcessingFilter] = useState("All")

  // Pagination States
  const [currentPage, setCurrentPage] = useState(1)
  const [entriesPerPage, setEntriesPerPage] = useState(10)

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchDocuments()
      // Reset ke halaman pertama setiap kali filter berubah
      setCurrentPage(1)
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

  const handleDelete = async (id: number, title: string) => {
    const isConfirmed = window.confirm(`Yakin ingin menghapus dokumen "${title}"?`);
    if (!isConfirmed) return;

    try {
      await documentService.deleteDocument(id);
      setDocs(prevDocs => prevDocs.filter(doc => doc.id !== id));
      
      // Penyesuaian jika data di halaman terakhir habis terhapus
      if (currentDocs.length === 1 && currentPage > 1) {
        setCurrentPage(prev => prev - 1);
      }
    } catch (err: any) {
      alert(err.message || "Gagal menghapus dokumen.");
    }
  };

  // --- Pagination Logic ---
  const indexOfLastDoc = currentPage * entriesPerPage
  const indexOfFirstDoc = indexOfLastDoc - entriesPerPage
  const currentDocs = docs.slice(indexOfFirstDoc, indexOfLastDoc)
  const totalPages = Math.ceil(docs.length / entriesPerPage)

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1)
  }

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">All Documents</h1>
          <p className="text-sm text-gray-600">Manage your knowledge base documents</p>
        </div>
      </div>

      {/* Filter Section */}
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
            <option value="IMG">Image</option>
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

      {/* Table Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white">
              <tr>
                <th className="p-4 text-left font-semibold">Title</th>
                <th className="p-4 text-left font-semibold">Type</th>
                <th className="p-4 text-left font-semibold">Status</th>
                <th className="p-4 text-left font-semibold">Processing Status</th>
                <th className="p-4 text-left font-semibold">Uploaded</th>
                <th className="p-4 text-left font-semibold">Size</th>
                <th className="p-4 text-left font-semibold w-24">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="p-12 text-center text-gray-500">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500 mx-auto mb-3"></div>
                    Loading...
                  </td>
                </tr>
              ) : currentDocs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-12 text-center text-gray-500">
                    No documents found
                  </td>
                </tr>
              ) : (
                currentDocs.map((doc) => (
                  <tr key={doc.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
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
                    <td className="p-4 font-medium text-gray-900 capitalize">
                      {doc.processing_status}
                    </td>
                    <td className="p-4 text-gray-600">{doc.uploaded}</td>
                    <td className="p-4 text-gray-600 font-medium">{doc.file_size}</td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <Link 
                          href={`/knowledge/edit/${doc.id}`} 
                          className="p-2 hover:bg-indigo-50 text-indigo-600 rounded-lg transition" 
                          title="Edit"
                        >
                          <FiEdit2 size={18} />
                        </Link>
                        
                        <button 
                          onClick={() => handleDelete(doc.id, doc.title)}
                          className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition" 
                          title="Delete"
                        >
                          <FiTrash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        {!isLoading && docs.length > 0 && (
          <div className="p-4 border-t border-gray-100 bg-gray-50 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <span>Show</span>
              <select
                value={entriesPerPage}
                onChange={(e) => {
                  setEntriesPerPage(Number(e.target.value))
                  setCurrentPage(1) // Kembali ke halaman 1 saat jumlah entri diubah
                }}
                className="px-2 py-1 border border-gray-300 rounded-lg bg-white focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={30}>30</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
              <span>entries</span>
            </div>

            <div className="flex items-center gap-4 text-gray-600">
              <span>
                Showing <span className="font-medium text-gray-900">{indexOfFirstDoc + 1}</span> to <span className="font-medium text-gray-900">{Math.min(indexOfLastDoc, docs.length)}</span> of <span className="font-medium text-gray-900">{docs.length}</span> entries
              </span>
              
              <div className="flex items-center gap-1">
                <button
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                  className="p-1 rounded-md hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  title="Previous Page"
                >
                  <FiChevronLeft size={20} />
                </button>
                <span className="px-3 py-1 bg-white border border-gray-200 rounded-md font-medium text-indigo-600">
                  {currentPage}
                </span>
                <button
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  className="p-1 rounded-md hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  title="Next Page"
                >
                  <FiChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}