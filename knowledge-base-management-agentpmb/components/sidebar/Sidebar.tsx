"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaRocket, FaGithub } from 'react-icons/fa';
import { FaHome, FaCloudUploadAlt } from "react-icons/fa";
import { FiLogOut, FiUpload } from "react-icons/fi";
import { IoMdArrowRoundBack } from "react-icons/io";
import { TiHome } from "react-icons/ti";

export default function Sidebar() {
  const path = usePathname();

  const menu = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Upload", href: "/dashboard/upload" },
  ];

  return (
    <div className="w-64 bg-white shadow-lg p-6 flex flex-col justify-between">
      <div>
        <div className="mb-6 p-2">
          <h1 className="text-xs font-medium text-gray-600">Knowledge Base Management</h1>
          <div className="text-indigo-600 font-bold text-xl">Agent PMB</div>
        </div>

        {/* <nav className="space-y-3">
          {menu.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-4 py-2 rounded-lg font-medium ${
                path === item.href
                  ? "bg-indigo-500 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav> */}
        <nav className="space-y-3">
          <Link href="/dashboard" className={`flex items-center space-x-4 px-4 py-2 rounded-lg font-medium ${
            path === "/dashboard"
              ? "bg-indigo-500 text-white"
              : "text-gray-700 hover:bg-gray-100"
          }`}><TiHome className="text-md"/><span>Dashboard</span>
          </Link>
          
          <Link href="/dashboard/upload" className={`flex items-center space-x-4 px-4 py-2 rounded-lg font-medium ${
            path === "/dashboard/upload"
              ? "bg-indigo-500 text-white"
              : "text-gray-700 hover:bg-gray-100"
          }`}><FiUpload className="text-md"/>
            <span>Upload</span>
          </Link>
        </nav>
      </div>

      <button
        onClick={() => {
          localStorage.removeItem("admin_token");
          window.location.href = "/login";
        }}
        className="flex items-center space-x-4 px-4 py-2 font-medium text-left hover:bg-red-400 rounded-xl text-gray-700 hover:text-white "><FiLogOut /><span>Logout</span>
      </button>
    </div>
  );
}