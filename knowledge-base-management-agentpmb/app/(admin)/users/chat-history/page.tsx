"use client";

import { useState, useMemo } from "react";
import { FiExternalLink, FiCalendar, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { IoSearch } from "react-icons/io5";
import { chatService } from "@/lib/api"; 
import Link from "next/link";
import useSWR from "swr";

interface ChatSession {
  id: string;
  user_id?: number | null;  
  guest_id?: string | null;
  user: string;
  email: string;
  type: "Registered" | "Guest";
  time: string;
}

export default function ChatHistory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState(10);

  const { data: history = [], isLoading, error } = useSWR<ChatSession[]>(
    "chatHistory",
    chatService.getChatHistory,
    {
      revalidateOnFocus: false, 
      dedupingInterval: 60000,  
    }
  );

  const filteredHistory = useMemo(() => {
    return history.filter(chat => 
      chat.user.toLowerCase().includes(searchQuery.toLowerCase()) || 
      chat.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [history, searchQuery]);

  const indexOfLastItem = currentPage * entriesPerPage;
  const indexOfFirstItem = indexOfLastItem - entriesPerPage;
  const currentItems = filteredHistory.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredHistory.length / entriesPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1); 
  };

  if (error) {
     console.error("Failed to load data:", error);
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Chat History</h1>
          <p className="text-sm text-gray-600">Monitor all agent interactions with users</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex gap-4 items-center">
        <div className="relative flex-1 w-full md:max-w-md">
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search users by name or email..."
            className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition">
            <IoSearch className="text-lg" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white">
              <tr>
                <th className="p-4 text-left font-semibold">User</th>
                <th className="p-4 text-left font-semibold">Type</th>
                <th className="p-4 text-left font-semibold">Email</th>
                <th className="p-4 text-left font-semibold">Timestamp</th>
                <th className="p-4 text-center font-semibold w-24">Details</th>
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
                    No chat history found
                  </td>
                </tr>
              ) : (
                currentItems.map((chat) => (
                  <tr key={chat.id} className="border-b border-gray-100 hover:bg-gray-50 transition text-gray-600">
                    <td className="p-4 font-medium text-gray-900">{chat.user}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider inline-block ${
                        chat.type === "Registered" 
                          ? "bg-blue-50 text-blue-600 border border-blue-100" 
                          : "bg-gray-100 text-gray-600 border border-gray-200"
                      }`}>
                        {chat.type}
                      </span>
                    </td>
                    <td className="p-4 text-sm">{chat.email}</td>
                    <td className="p-4 text-gray-500 font-medium">
                      <div className="flex items-center gap-1.5">
                        <FiCalendar size={14} className="text-gray-400" />
                        {chat.time}
                      </div>
                    </td>
                    <td className="p-4 text-center">
                    <div className="flex justify-center">
                      <Link 
                        href={
                          chat.type === "Registered" && chat.user_id
                            ? `/users/chat-history/detail?user_id=${chat.user_id}&name=${encodeURIComponent(chat.user)}`
                            : `/users/chat-history/detail?guest_id=${chat.guest_id || chat.id}&name=${encodeURIComponent(chat.user)}`
                        }
                        className="p-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition inline-flex items-center" 
                        title="View Details"
                      >
                        <FiExternalLink size={16} />
                      </Link>
                    </div>
                  </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {!isLoading && filteredHistory.length > 0 && (
          <div className="p-4 border-t border-gray-100 bg-gray-50 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <span>Show</span>
              <select
                value={entriesPerPage}
                onChange={(e) => {
                  setEntriesPerPage(Number(e.target.value));
                  setCurrentPage(1);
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
                Showing <span className="font-medium text-gray-900">{indexOfFirstItem + 1}</span> to <span className="font-medium text-gray-900">{Math.min(indexOfLastItem, filteredHistory.length)}</span> of <span className="font-medium text-gray-900">{filteredHistory.length}</span> entries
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
  );
}