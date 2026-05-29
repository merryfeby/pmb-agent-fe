"use client"

import { useState, useEffect } from "react"
import { FiChevronLeft, FiChevronRight, FiTrendingUp } from "react-icons/fi"
import { logService } from "@/lib/api"

interface QuestionItem {
  id: number
  question: string
  category: string
  count: number
  last_asked: string
}

export default function MostAskedQuestionsPage() {
  const [questions, setQuestions] = useState<QuestionItem[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const [currentPage, setCurrentPage] = useState(1)
  const [entriesPerPage, setEntriesPerPage] = useState(10)

  useEffect(() => {
    const fetchLogsData = async () => {
      try {
        setIsLoading(true)
        const data = await logService.getMostAskedQuestions()
        setQuestions(data)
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
  const currentItems = questions.slice(indexOfFirstItem, indexOfLastItem)
  const totalPages = Math.ceil(questions.length / entriesPerPage)

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1)
  }

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Most Asked Questions</h1>
        <p className="text-sm text-gray-600">Overview of questions frequently asked by candidates</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full table-fixed text-sm min-w-[640px]">
            <thead className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white">
              <tr>
                <th className="p-4 text-left font-semibold w-16">No</th>
                <th className="p-4 text-left font-semibold">Question</th>
                <th className="p-4 text-left font-semibold w-40">Total Asked</th>
                <th className="p-4 text-left font-semibold w-48">Last Asked</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={4} className="p-12 text-center text-gray-500">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500 mx-auto mb-3"></div>
                    Loading...
                  </td>
                </tr>
              ) : currentItems.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-12 text-center text-gray-500">
                    No questions found
                  </td>
                </tr>
              ) : (
                currentItems.map((item, index) => (
                  <tr key={item.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                    <td className="p-4 font-medium text-gray-600 truncate">{indexOfFirstItem + index + 1}</td>
                    <td className="p-4 font-medium text-gray-900 break-words whitespace-normal">"{item.question}"</td>
                    <td className="p-4">
                      <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-semibold border border-indigo-100 flex items-center gap-1 w-fit">
                        <FiTrendingUp size={12} /> {item.count}x
                      </span>
                    </td>
                    <td className="p-4 text-gray-600 truncate">{item.last_asked}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {!isLoading && questions.length > 0 && (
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
                Showing <span className="font-medium text-gray-900">{indexOfFirstItem + 1}</span> to <span className="font-medium text-gray-900">{Math.min(indexOfLastItem, questions.length)}</span> of <span className="font-medium text-gray-900">{questions.length}</span> entries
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