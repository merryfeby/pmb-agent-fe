"use client"

import { useState, useEffect } from "react"
import { FiChevronLeft, FiChevronRight } from "react-icons/fi"
import { logService } from "@/lib/api"

interface UploadLogItem {
  id: number
  title: string
  type: string
  file_size: string
  admin_name: string
  uploaded_at: string
}

export default function RecentUploadsPage() {
  const [uploads, setUploads] = useState<UploadLogItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const [currentPage, setCurrentPage] = useState(1)
  const [entriesPerPage, setEntriesPerPage] = useState(10)

   useEffect(() => {
      const fetchLogsData = async () => {
        try {
          setIsLoading(true)
          const data = await logService.getRecentUploads()
          setUploads(data)
        } catch (error: any) {
          console.error(error.message)
        } finally {
          setIsLoading(false)
        }
      }
  
      fetchLogsData()
    }, [])

  const indexOfLastItem = currentPage * entriesPerPage
  const indexOfFirstItem = indexOfLastItem - entriesPerPage
  const currentItems = uploads.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(uploads.length / entriesPerPage)

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1)
  }

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Recent Uploads</h1>
        <p className="text-sm text-gray-600">History of newly uploaded knowledge base files</p>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white">
              <tr>
                <th className="p-4 text-left font-semibold">Document Title</th>
                <th className="p-4 text-left font-semibold">Type</th>
                <th className="p-4 text-left font-semibold">File Size</th>
                <th className="p-4 text-left font-semibold">Uploaded By</th>
                <th className="p-4 text-left font-semibold">Date Uploaded</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-gray-500">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500 mx-auto mb-3"></div>
                    Loading...
                  </td>
                </tr>
              ) : currentItems.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-12 text-center text-gray-500">
                    No documents found
                  </td>
                </tr>
              ) : (
                currentItems.map((file) => (
                  <tr key={file.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                    <td className="p-4 font-medium text-gray-900">{file.title}</td>
                    <td className="p-4">
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs font-bold uppercase">
                        {file.type}
                      </span>
                    </td>
                    <td className="p-4 text-gray-600 font-medium">{file.file_size}</td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 font-semibold rounded-lg text-xs border border-indigo-100">
                        {file.admin_name}
                      </span>
                    </td>
                    <td className="p-4 text-gray-600">{file.uploaded_at}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        {!isLoading && uploads.length > 0 && (
          <div className="p-4 border-t border-gray-100 bg-gray-50 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <span>Show</span>
              <select
                value={entriesPerPage}
                onChange={(e) => {
                  setEntriesPerPage(Number(e.target.value))
                  setCurrentPage(1)
                }}
                className="px-2 py-1 border border-gray-300 rounded-lg bg-white focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
              <span>entries</span>
            </div>

            <div className="flex items-center gap-4 text-gray-600">
              <span>
                Showing <span className="font-medium text-gray-900">{indexOfFirstItem + 1}</span> to <span className="font-medium text-gray-900">{Math.min(indexOfLastItem, uploads.length)}</span> of <span className="font-medium text-gray-900">{uploads.length}</span> entries
              </span>
              
              <div className="flex items-center gap-1">
                <button
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                  className="p-1 rounded-md hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition"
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