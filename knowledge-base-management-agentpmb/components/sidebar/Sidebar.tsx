// "use client";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { FaRocket, FaGithub } from 'react-icons/fa';
// import { FaHome, FaCloudUploadAlt } from "react-icons/fa";
// import { FiLogOut, FiUpload } from "react-icons/fi";
// import { IoMdArrowRoundBack } from "react-icons/io";
// import { TiHome } from "react-icons/ti";

// export default function Sidebar() {
//   const path = usePathname();

//   const menu = [
//     { name: "Dashboard", href: "/dashboard" },
//     { name: "Upload", href: "/dashboard/upload" },
//   ];

//   return (
//     <div className="w-64 bg-white shadow-lg p-6 flex flex-col justify-between">
//       <div>
//         <div className="mb-6 p-2">
//           <h1 className="text-xs font-medium text-gray-600">Knowledge Base Management</h1>
//           <div className="text-indigo-600 font-bold text-xl">Agent PMB</div>
//         </div>

//         {/* <nav className="space-y-3">
//           {menu.map((item) => (
//             <Link
//               key={item.href}
//               href={item.href}
//               className={`block px-4 py-2 rounded-lg font-medium ${
//                 path === item.href
//                   ? "bg-indigo-500 text-white"
//                   : "text-gray-700 hover:bg-gray-100"
//               }`}
//             >
//               {item.name}
//             </Link>
//           ))}
//         </nav> */}
//         <nav className="space-y-3">
//           <Link href="/dashboard" className={`flex items-center space-x-4 px-4 py-2 rounded-lg font-medium ${
//             path === "/dashboard"
//               ? "bg-indigo-500 text-white"
//               : "text-gray-700 hover:bg-gray-100"
//           }`}><TiHome className="text-md"/><span>Dashboard</span>
//           </Link>
          
//           <Link href="/dashboard/upload" className={`flex items-center space-x-4 px-4 py-2 rounded-lg font-medium ${
//             path === "/dashboard/upload"
//               ? "bg-indigo-500 text-white"
//               : "text-gray-700 hover:bg-gray-100"
//           }`}><FiUpload className="text-md"/>
//             <span>Upload</span>
//           </Link>
//         </nav>
//       </div>

//       <button
//         onClick={() => {
//           localStorage.removeItem("admin_token");
//           window.location.href = "/login";
//         }}
//         className="flex items-center space-x-4 px-4 py-2 font-medium text-left hover:bg-red-400 rounded-xl text-gray-700 hover:text-white "><FiLogOut /><span>Logout</span>
//       </button>
//     </div>
//   );
// }


// "use client";
// import Link from "next/link";
// // 1. Tambahkan useRouter di sini
// import { usePathname, useRouter } from "next/navigation"; 
// import { 
//   FiPieChart, 
//   FiDatabase, 
//   FiUpload, 
//   FiUsers, 
//   FiMessageSquare, 
//   FiLogOut 
// } from "react-icons/fi";

// export default function Sidebar() {
//   const path = usePathname();
//   const router = useRouter(); // 2. Inisialisasi router Next.js

//   const menuGroups = [
//     {
//       title: "OVERVIEW",
//       items: [
//         { name: "Dashboard", href: "/dashboard", icon: FiPieChart },
//       ],
//     },
//     {
//       title: "KNOWLEDGE",
//       items: [
//         { name: "All Documents", href: "/knowledge/alldocuments", icon: FiDatabase },
//         { name: "Upload Document", href: "/knowledge/upload", icon: FiUpload },
//       ],
//     },
//     {
//       title: "USERS & LOGS",
//       items: [
//         { name: "User Management", href: "/users/usermanagement", icon: FiUsers },
//         { name: "Chat History", href: "/users/history", icon: FiMessageSquare },
//       ],
//     },
//   ];

//   return (
//     <div className="w-64 bg-white shadow-lg p-6 flex flex-col justify-between h-full border-r border-gray-100">
//       <div>
//         <div className="mb-8 p-2">
//           <h1 className="text-xs font-bold tracking-wider text-gray-400 uppercase mb-1">
//             Knowledge Base
//           </h1>
//           <div className="text-indigo-600 font-extrabold text-2xl tracking-tight">
//             Agent PMB
//           </div>
//         </div>

//         <nav className="space-y-6">
//           {menuGroups.map((group, index) => (
//             <div key={index}>
//               <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 px-2">
//                 {group.title}
//               </p>
              
//               <div className="space-y-1.5">
//                 {group.items.map((item) => {
//                   const Icon = item.icon;
//                   const isActive = path === item.href;

//                   return (
//                     <Link
//                       key={item.href}
//                       href={item.href}
//                       className={`flex items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
//                         isActive
//                           ? "bg-indigo-50 text-indigo-600"
//                           : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
//                       }`}
//                     >
//                       <Icon className={`text-lg ${isActive ? "text-indigo-600" : "text-gray-400"}`} />
//                       <span>{item.name}</span>
//                     </Link>
//                   );
//                 })}
//               </div>
//             </div>
//           ))}
//         </nav>
//       </div>

//       {/* Logout Button */}
//       <div className="pt-6 border-t border-gray-100">
//         <button
//           onClick={() => {
//             // 3. Ubah logika logout menggunakan router Next.js
//             localStorage.removeItem("admin_token");
//             router.replace("/login"); // Gunakan replace, bukan push atau window.location
//           }}
//           className="flex w-full items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-500 transition-all hover:bg-rose-50 hover:text-rose-600 group"
//         >
//           <FiLogOut className="text-lg text-gray-400 group-hover:text-rose-500" />
//           <span>Logout</span>
//         </button>
//       </div>
//     </div>
//   );

"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation"; 
import { 
  FiPieChart, 
  FiDatabase, 
  FiUpload, 
  FiUsers, 
  FiMessageSquare, 
  FiLogOut,
  FiShield 
} from "react-icons/fi";

export default function Sidebar() {
  const path = usePathname();
  const router = useRouter(); 

  const menuGroups = [
    {
      title: "OVERVIEW",
      items: [
        { name: "Dashboard", href: "/dashboard", icon: FiPieChart },
      ],
    },
    {
      title: "KNOWLEDGE",
      items: [
        { name: "All Documents", href: "/knowledge/alldocuments", icon: FiDatabase },
        { name: "Upload Document", href: "/knowledge/upload", icon: FiUpload },
      ],
    },
    {
      title: "USERS & LOGS",
      items: [
        { name: "User Management", href: "/users/user-management", icon: FiUsers },
        // { name: "Admin Management", href: "/users/admin-management", icon: FiShield },
        { name: "Chat History", href: "/users/chat-history", icon: FiMessageSquare },
      ],
    },
  ];

  return (
    <div className="w-64 bg-white shadow-lg p-6 flex flex-col justify-between h-full border-r border-gray-100">
      <div>
        <div className="mb-8 p-2">
          <h1 className="text-xs font-bold tracking-wider text-gray-400 uppercase mb-1">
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

      <div className="pt-6 border-t border-gray-100">
        <button
          onClick={() => {
            localStorage.removeItem("admin_token");
            router.replace("/login"); 
          }}
          className="flex w-full items-center space-x-3 px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-500 transition-all hover:bg-rose-50 hover:text-rose-600 group"
        >
          <FiLogOut className="text-lg text-gray-400 group-hover:text-rose-500" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}