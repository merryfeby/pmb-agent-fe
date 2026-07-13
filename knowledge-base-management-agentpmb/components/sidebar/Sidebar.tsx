"use client";
import Link from "next/link";
import { usePathname } from "next/navigation"; 
import { 
  FiPieChart, 
  FiDatabase, 
  FiUpload, 
  FiUsers, 
  FiMessageSquare, 
  FiLogOut,
  FiClock,
  FiRefreshCw,
  FiHelpCircle,
  FiDollarSign
} from "react-icons/fi";
import { authService } from "@/lib/api"; 
import "../../styles/globals.css"

export default function Sidebar() {
  const path = usePathname();

  const menuGroups = [
    {
      title: "OVERVIEW",
      items: [
        { name: "Dashboard", href: "/overview/dashboard", icon: FiPieChart },
        { name: "Cost Report", href: "/overview/cost-report", icon: FiDollarSign },
      ],
    },
    {
      title: "KNOWLEDGE",
      items: [
        { name: "All Documents", href: "/knowledge/alldocuments", icon: FiDatabase },
        { name: "Upload Document", href: "/knowledge/upload", icon: FiUpload },
        { name: "Recent Uploads", href: "/knowledge/recent-uploads", icon: FiClock },
        { name: "Recent Updates", href: "/knowledge/recent-updates", icon: FiRefreshCw},
      ],
    },
    {
      title: "USERS & LOGS",
      items: [
        { name: "User Management", href: "/users/user-management", icon: FiUsers },
        { name: "Chat History", href: "/users/chat-history", icon: FiMessageSquare },
        { name: "Most Asked Questions", href: "/users/most-asked-questions", icon: FiHelpCircle },
      ],
    },
  ];

  return (
    <div className="w-64 bg-white shadow-lg p-6 flex flex-col justify-between h-screen border-r border-gray-100">
      <div className="flex-1 overflow-y-auto pr-2 hide-scrollbar">
        <div className="mb-4 p-2">
          <h1 className="text-xs font-bold tracking-wider text-gray-400 uppercase">
            Knowledge Base
          </h1>
          <div className="text-indigo-600 font-extrabold text-2xl tracking-tight">
            Agent PMB
          </div>
        </div>

        <nav className="space-y-6">
          {menuGroups.map((group, index) => (
            <div key={index}>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-2">
                {group.title}
              </p>
              
              <div className="space-y-1.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = path === item.href;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                        isActive
                          ? "bg-indigo-50 text-indigo-600"
                          : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
                      }`}
                    >
                      <Icon className={`text-lg ${isActive ? "text-indigo-600" : "text-gray-400"}`} />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      <div className="pt-6 border-t border-gray-100 bg-white">
        <button
          onClick={() => {authService.logout()}}
          className="cursor-pointer flex w-full items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-500 transition-all hover:bg-rose-50 hover:text-rose-600 group"
        >
          <FiLogOut className="text-lg text-gray-400 group-hover:text-rose-500" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
