"use client"

import { useState, useEffect } from "react"
import { FiTrash2, FiAlertCircle, FiCheckCircle, FiChevronLeft, FiChevronRight } from "react-icons/fi"
import { logService } from "@/lib/api"

interface UpdateLogItem {
  id: number
  type: 'DELETED' | 'WARNING' | 'ACTIVE'
  message: string
  time: string
  admin_name: string 
}

export default function RecentUpdatesPage() {
  const [lastUpdatedDocs, setLastUpdatedDocs] = useState<UpdateLogItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const [currentPage, setCurrentPage] = useState(1)
  const [entriesPerPage, setEntriesPerPage] = useState(10)

  useEffect(() => {
    const fetchLogsData = async () => {
      try {
        setIsLoading(true)
        const data = await logService.getRecentUpdates()
        setLastUpdatedDocs(data)
      } catch (error: any) {
        console.error(error.message)
      } finally {
        setIsLoading(false)
      }
    }

    fetchLogsData()
  }, [])


  const indexOfLastDoc = currentPage * entriesPerPage
  const indexOfFirstDoc = indexOfLastDoc - entriesPerPage
  const currentDocs = lastUpdatedDocs.slice(indexOfFirstDoc, indexOfLastDoc)
  const totalPages = Math.ceil(lastUpdatedDocs.length / entriesPerPage)

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1)
  }

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Recent Updates</h1>
        <p className="text-sm text-gray-600">Track history of modifications made to documents</p>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
        <div className="p-6 flex-1">
          <div className="space-y-4">
            {isLoading ? (
              <div className="p-12 text-center text-gray-500">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500 mx-auto mb-3"></div>
                Loading...
              </div>
            ) : currentDocs.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-4">No recent updates found</p>
            ) : (
              currentDocs.map((log, idx) => (
                <div key={idx} className="flex items-start gap-4 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                  <div className={`p-2.5 rounded-xl mt-0.5 ${
                    log.type === 'DELETED' ? 'bg-red-50 text-red-500' : 
                    log.type === 'WARNING' ? 'bg-amber-50 text-amber-500' : 'bg-green-50 text-green-500'
                  }`}>
                    {log.type === 'DELETED' ? <FiTrash2 size={18} /> : 
                     log.type === 'WARNING' ? <FiAlertCircle size={18} /> : <FiCheckCircle size={18} />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-800">{log.message}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {log.time} <span className="text-gray-300 mx-1.5">•</span> <span className="text-indigo-600 font-medium">By: {log.admin_name}</span>
                    </p>
                  </div>
                  <div>
                    <span className={`text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider ${
                      log.type === 'DELETED' ? 'bg-red-100 text-red-600' : 
                      log.type === 'WARNING' ? 'bg-amber-100 text-amber-600' : 'bg-green-100 text-green-600'
                    }`}>
                      {log.type === 'DELETED' ? 'DELETED' : log.type === 'WARNING' ? 'INACTIVE' : 'ACTIVE'}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {!isLoading && lastUpdatedDocs.length > 0 && (
          <div className="p-4 px-6 border-t border-gray-100 bg-gray-50 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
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
                <option value={30}>30</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
              <span>entries</span>
            </div>

            <div className="flex items-center gap-4 text-gray-600">
              <span>
                Showing <span className="font-medium text-gray-900">{indexOfFirstDoc + 1}</span> to <span className="font-medium text-gray-900">{Math.min(indexOfLastDoc, lastUpdatedDocs.length)}</span> of <span className="font-medium text-gray-900">{lastUpdatedDocs.length}</span> entries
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