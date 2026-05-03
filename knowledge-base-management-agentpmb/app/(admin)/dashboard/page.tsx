// "use client";
// import { useRouter } from "next/navigation";
// import { useState, useMemo } from "react";
// import { IoSearch } from "react-icons/io5";

// export default function DashboardPage() {
//   const router = useRouter();

//  const docs = [
//     { id: 1, title: "Brosur PMB", type: "PDF", status: "Active", date: "2026-03-25" },
//     { id: 2, title: "Biaya Kuliah", type: "DOCX", status: "Inactive", date: "2026-03-20" },
//     { id: 3, title: "FAQ", type: "TXT", status: "Active", date: "2026-03-18" },
//   ];

//   const [searchQuery, setSearchQuery] = useState("");
//   const [typeFilter, setTypeFilter] = useState("All");
//   const [statusFilter, setStatusFilter] = useState("All");
//   const [syncFilter, setSyncFilter] = useState("All");

//  const filteredDocs = useMemo(() => {
//     return docs.filter((doc) => {
//       const matchSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase());
//       const matchType = typeFilter === "All" || doc.type === typeFilter;
//       const matchStatus = statusFilter === "All" || doc.status === statusFilter;
//     });
//   }, [searchQuery, typeFilter, statusFilter, syncFilter]);


//   const total = docs.length;
//   const active = docs.filter((d) => d.status === "Active").length;
//   const inactive = docs.filter((d) => d.status === "Inactive").length;

//   return (
//     <div>
//       <div className="flex mb-6">
//         <div>
//           <h1 className="text-2xl font-bold">Dashboard</h1>
//           <p className="text-sm text-gray-600">
//             Manage knowledge for AI Agent
//           </p>
//         </div>
//       </div>
//       <div className="grid grid-cols-3 gap-4 mb-6">
//         <div className="bg-white p-4 rounded-xl shadow">
//           <p className="text-sm text-gray-500">Total Source</p>
//           <h2 className="text-2xl font-bold">{total}</h2>
//         </div>

//         <div className="bg-white p-4 rounded-xl shadow">
//           <p className="text-sm text-gray-500">Active</p>
//           <h2 className="text-2xl font-bold text-green-500">{active}</h2>
//         </div>

//         <div className="bg-white p-4 rounded-xl shadow">
//           <p className="text-sm text-gray-500">Inactive</p>
//           <h2 className="text-2xl font-bold text-red-500">{inactive}</h2>
//         </div>
//       </div>

//       <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row gap-4 justify-between items-center">
//         <div className="relative w-full md:w-1/3">
//           <input
//             type="text"
//             placeholder="Search documents..."
//             className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
//           />
//           <button className="absolute right-1 top-1 bottom-1 px-4 bg-indigo-500 text-xs text-white font-semibold
//            rounded-lg hover:bg-indigo-600 transition-all cursor-pointer"><IoSearch className="text-sm"/></button>
//         </div>
//         <div className="flex w-full md:w-auto gap-3 overflow-x-auto pb-2 md:pb-0">
//           <select 
//             value={typeFilter} 
//             onChange={(e) => setTypeFilter(e.target.value)}
//             className="px-3 py-2 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:border-indigo-500 cursor-pointer">
//             <option value="All">All Types</option>
//             <option value="PDF">PDF</option>
//             <option value="IMG">Image</option>
//             <option value="TXT">TXT</option>
//             <option value="DOCX">DOCX</option>
//           </select>
//           <select 
//             value={statusFilter} 
//             onChange={(e) => setStatusFilter(e.target.value)}
//             className="px-3 py-2 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:border-indigo-500 cursor-pointer">
//             <option value="All">All Status</option>
//             <option value="Active">Active</option>
//             <option value="Inactive">Inactive</option>
//           </select>
//         </div>
//       </div>
      
//       <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
//         <table className="w-full text-xs text-left">
//           <thead className="bg-indigo-500 text-white">
//             <tr>
//               <th className="p-4">Title</th>
//               <th className="p-4">Type</th>
//               <th className="p-4">Status</th>
//               <th className="p-4">Uploaded</th>
//               <th className="p-4">Updated</th>
//               <th className="p-4">Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {docs.map((doc) => (
//               <tr key={doc.id} className="border-t-2 border-gray-200 hover:bg-gray-50">
//                 <td className="p-4 font-medium">{doc.title}</td>
//                 <td className="p-4">{doc.type}</td>
//                 <td className="p-4">
//                   <div className={`w-fit  text-xs font-semibold py-1 px-4 rounded-xl ${doc.status === "Active" ? "bg-green-100 text-green-500" : "bg-red-100 text-red-500" }`}>{doc.status}</div>
//                 </td>
//                 <td className="p-4">{doc.date}</td>
//                 <td className="p-4">{doc.date}</td>
//                 <td className="p-4 space-x-4 space-y-2 lg:space-y-0">
//                   <button className="px-4 py-1 cursor-pointer border-2 border-gray-300 rounded-lg text-gray-500 p-2 font-semibold transition-all hover:bg-green-500 hover:border-green-500 hover:text-white">View</button>
//                   <button className="px-4 py-1 cursor-pointer border-2 border-gray-300 rounded-lg text-gray-500 p-2 font-semibold ransition-all hover:bg-blue-500 hover:border-blue-500 hover:text-white">Hide</button>
//                   <button className="px-4 py-1 cursor-pointer border-2 border-gray-300 rounded-lg text-gray-500 p-2 font-semibold -all hover:bg-red-500 hover:border-red-500 hover:text-white">Delete</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

"use client";
import { 
  FiUsers, FiMessageSquare, FiClock, FiAlertCircle, 
  FiFileText, FiRefreshCw, FiTarget, FiHelpCircle, 
  FiDatabase, FiTerminal, FiTrendingUp, FiActivity 
} from "react-icons/fi";

export default function DashboardAnalyticsPage() {
  const statsOverview = {
    totalDocs: 24,
    activeDocs: 20,
    inactiveDocs: 4,
    totalUsers: 842,
    lastSync: "2026-05-04 03:45 WIB",
  };

  const agentPerformance = {
    totalConversations: { today: 145, week: 890, month: 3240 },
    avgResponseTime: "1.2s",
    successRate: "94.5%",
    accuracy: "98.2%",
    unanswered: { total: 45, percentage: "1.3%" },
  };

  const mostAsked = [
    { text: "Berapa biaya UKT jurusan Informatika?", count: 124 },
    { text: "Kapan batas akhir pendaftaran gelombang 2?", count: 98 },
    { text: "Apakah ada beasiswa jalur prestasi?", count: 76 },
    { text: "Cara daftar ulang online bagaimana?", count: 65 },
    { text: "Syarat masuk DKV pakai portofolio apa saja?", count: 42 },
  ];

  const recentQueries = [
    { user: "Budi", query: "Syarat daftar ulang?", time: "5 min ago" },
    { user: "Siti", query: "Berapa SKS semester 1?", time: "12 min ago" },
    { user: "Anon", query: "Nomor rekening kampus?", time: "28 min ago" },
  ];

  const recentDocs = [
    { title: "Brosur_PMB_2026.pdf", type: "PDF", time: "2 hours ago" },
    { title: "FAQ_Update_Mei.docx", type: "DOCX", time: "5 hours ago" },
    { title: "Biaya_Kuliah.xlsx", type: "Excel", time: "1 day ago" },
  ];

  const systemLogs = [
    { type: "WARNING", message: "High latency on Vector DB", time: "10:02 AM" },
    { type: "ERROR", message: "Failed to parse User UUID", time: "09:15 AM" },
    { type: "INFO", message: "Knowledge base sync complete", time: "08:00 AM" },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-sm text-gray-600">Overview & Analytics of Agent PMB</p>
      </div>
      <section>
        <h2 className="text-lg font-bold text-gray-700 border-b border-gray-200 pb-2 mb-4 flex items-center gap-2">
          <FiDatabase className="text-indigo-500" /> Statistics Overview
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          <div className="p-5 rounded-2xl shadow-sm border border-blue-100 bg-gradient-to-br from-blue-50 to-white flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-blue-600 mb-1">Total Documents</p>
              <h2 className="text-3xl font-extrabold text-gray-800">{statsOverview.totalDocs}</h2>
              <p className="text-xs text-gray-500 mt-1">
                <span className="text-green-600 font-semibold">{statsOverview.activeDocs} Active</span> vs <span className="text-red-500 font-semibold">{statsOverview.inactiveDocs} Inactive</span>
              </p>
            </div>
            <div className="p-3 bg-blue-600 text-white rounded-full shadow-lg shadow-blue-200">
              <FiFileText className="text-2xl" />
            </div>
          </div>

          <div className="p-5 rounded-2xl shadow-sm border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-emerald-600 mb-1">Total Users</p>
              <h2 className="text-3xl font-extrabold text-gray-800">{statsOverview.totalUsers}</h2>
              <p className="text-xs text-gray-500 mt-1">Students registered via Google</p>
            </div>
            <div className="p-3 bg-emerald-500 text-white rounded-full shadow-lg shadow-emerald-200">
              <FiUsers className="text-2xl" />
            </div>
          </div>

          <div className="p-5 rounded-2xl shadow-sm border border-gray-200 bg-gradient-to-br from-gray-50 to-white flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-600 mb-1">Last Sync / Update</p>
              <h2 className="text-xl font-bold text-gray-800 mt-2">{statsOverview.lastSync}</h2>
              <p className="text-xs text-gray-500 mt-1">Vector DB & Documents</p>
            </div>
            <div className="p-3 bg-gray-600 text-white rounded-full shadow-lg shadow-gray-200">
              <FiRefreshCw className="text-2xl" />
            </div>
          </div>

        </div>
      </section>
      <section>
        <h2 className="text-lg font-bold text-gray-700 border-b border-gray-200 pb-2 mb-4 flex items-center gap-2">
          <FiTrendingUp className="text-indigo-500" /> Agent Performance
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="p-5 rounded-2xl shadow-sm border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white">
             <div className="flex justify-between items-start">
               <div>
                 <p className="text-sm font-semibold text-indigo-600 mb-1">Conversations</p>
                 <h2 className="text-3xl font-extrabold text-gray-800">{agentPerformance.totalConversations.month}</h2>
               </div>
               <div className="p-2 bg-indigo-600 text-white rounded-full"><FiMessageSquare /></div>
             </div>
             <p className="text-xs text-gray-500 mt-3 font-medium">
                Today: {agentPerformance.totalConversations.today} | Week: {agentPerformance.totalConversations.week}
             </p>
          </div>

          <div className="p-5 rounded-2xl shadow-sm border border-green-100 bg-gradient-to-br from-green-50 to-white">
             <div className="flex justify-between items-start">
               <div>
                 <p className="text-sm font-semibold text-green-600 mb-1">Avg Response Time</p>
                 <h2 className="text-3xl font-extrabold text-gray-800">{agentPerformance.avgResponseTime}</h2>
               </div>
               <div className="p-2 bg-green-500 text-white rounded-full"><FiClock /></div>
             </div>
          </div>

          <div className="p-5 rounded-2xl shadow-sm border border-purple-100 bg-gradient-to-br from-purple-50 to-white">
             <div className="flex justify-between items-start">
               <div>
                 <p className="text-sm font-semibold text-purple-600 mb-1">Success & Accuracy</p>
                 <div className="flex items-baseline gap-2">
                   <h2 className="text-3xl font-extrabold text-gray-800">{agentPerformance.successRate}</h2>
                 </div>
               </div>
               <div className="p-2 bg-purple-500 text-white rounded-full"><FiTarget /></div>
             </div>
             <p className="text-xs text-gray-500 mt-3 font-medium">Accuracy Model: <span className="text-purple-600">{agentPerformance.accuracy}</span></p>
          </div>

          <div className="p-5 rounded-2xl shadow-sm border border-rose-100 bg-gradient-to-br from-rose-50 to-white">
             <div className="flex justify-between items-start">
               <div>
                 <p className="text-sm font-semibold text-rose-600 mb-1">Unanswered Queries</p>
                 <h2 className="text-3xl font-extrabold text-rose-600">{agentPerformance.unanswered.total}</h2>
               </div>
               <div className="p-2 bg-rose-500 text-white rounded-full"><FiAlertCircle /></div>
             </div>
             <p className="text-xs text-gray-500 mt-3 font-medium">Unresolved: {agentPerformance.unanswered.percentage} of total</p>
          </div>
        </div>

        {/* --- CHART DAN MOST ASKED BERSEBELAHAN --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Chart Area (2/3 Lebar) */}
          <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-gray-800">Total Conversations Traffic</h3>
              <select className="text-sm border border-gray-200 text-gray-600 rounded-lg p-1.5 focus:outline-none focus:border-indigo-500 cursor-pointer">
                <option>Today</option>
                <option>This Week</option>
                <option>This Month</option>
              </select>
            </div>
            <div className="flex-1 w-full min-h-[250px] rounded-xl border-2 border-dashed border-gray-200 bg-gradient-to-b from-indigo-50/50 to-white flex items-center justify-center text-gray-400 font-medium">
              [ Area untuk Bar/Line Chart Recharts ]
            </div>
          </div>

          {/* Most Asked Questions (1/3 Lebar) */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
            <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
              <FiHelpCircle className="text-indigo-500"/> Most Asked Questions
            </h3>
            <div className="space-y-3 flex-1">
              {mostAsked.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <p className="text-sm text-gray-700 font-medium line-clamp-2 pr-2">{idx + 1}. "{item.text}"</p>
                  <span className="px-2.5 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-full">{item.count}x</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-gray-700 border-b border-gray-200 pb-2 mb-4 flex items-center gap-2">
          <FiActivity className="text-indigo-500" /> Recent Activities
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-sm font-bold text-gray-800 mb-4">Latest Uploaded Docs</h3>
            <ul className="space-y-3">
              {recentDocs.map((doc, idx) => (
                <li key={idx} className="flex justify-between items-center pb-2 border-b border-gray-50 last:border-0 last:pb-0">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-gray-700 truncate w-40">{doc.title}</span>
                    <span className="text-xs text-gray-400">{doc.time}</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-1 bg-gray-100 text-gray-600 rounded-lg">{doc.type}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-sm font-bold text-gray-800 mb-4">Latest User Queries</h3>
            <ul className="space-y-3">
              {recentQueries.map((q, idx) => (
                <li key={idx} className="flex flex-col pb-2 border-b border-gray-50 last:border-0 last:pb-0">
                  <span className="text-sm font-medium text-gray-700 truncate">"{q.query}"</span>
                  <span className="text-xs text-gray-400 mt-1">by <span className="text-indigo-500 font-semibold">{q.user}</span> • {q.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2"><FiTerminal className="text-indigo-500"/> System Logs</h3>
            <ul className="space-y-3 font-mono text-xs">
              {systemLogs.map((log, idx) => (
                <li key={idx} className="flex flex-col pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                  <div className="flex justify-between items-center mb-1">
                    <span className={`px-2 py-0.5 rounded font-bold ${
                      log.type === 'ERROR' ? 'bg-rose-100 text-rose-600' : 
                      log.type === 'WARNING' ? 'bg-amber-100 text-amber-600' : 
                      'bg-blue-100 text-blue-600'
                    }`}>
                      {log.type}
                    </span>
                    <span className="text-gray-400 font-sans">{log.time}</span>
                  </div>
                  <span className="text-gray-600 break-words mt-1">{log.message}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

    </div>
  );
}
