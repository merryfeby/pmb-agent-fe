"use client";
import { useState } from "react";
import { FiUsers, FiMessageSquare, FiClock, FiAlertCircle, FiFileText, FiRefreshCw, FiTarget, FiHelpCircle, FiDatabase, FiTerminal, FiTrendingUp, FiActivity } from "react-icons/fi";
// Impor komponen tambahan dari recharts
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function DashboardAnalyticsPage() {
  // State untuk mengontrol filter waktu grafik
  const [chartFilter, setChartFilter] = useState("Today");

  // Data Performa Agent yang ada (tetap sama)
  const agentPerformance = {
    totalConversations: { today: 14, week: 53, month: 130 },
    avgResponseTime: "5.2s",
    successRate: "94.5%",
    accuracy: "98.2%",
    unanswered: { total: 17, percentage: "1.3%" },
  };

  // --- DATA DUMMY BARU UNTUK CHART ---
  // Data dummy yang lebih terstruktur untuk sumbu X (misalnya jam, hari, minggu)
  // Data didistribusikan secara kasar berdasarkan total percakapan.
  const chartData = {
    Today: [
      { name: '08:00', uv: 10 }, { name: '10:00', uv: 25 }, { name: '12:00', uv: 35 }, { name: '14:00', uv: 45 }, { name: '16:00', uv: 20 }, { name: '18:00', uv: 5 }, { name: '20:00', uv: 5 }
    ],
    "This Week": [
      { name: 'Mon', uv: 110 }, { name: 'Tue', uv: 130 }, { name: 'Wed', uv: 160 }, { name: 'Thu', uv: 190 }, { name: 'Fri', uv: 140 }, { name: 'Sat', uv: 90 }, { name: 'Sun', uv: 70 }
    ],
    "This Month": [
      { name: 'W1', uv: 600 }, { name: 'W2', uv: 700 }, { name: 'W3', uv: 800 }, { name: 'W4', uv: 650 }, { name: 'W5', uv: 490 }
    ]
  };

  const currentChartData = chartData[chartFilter];

  // Data lainnya (tetap sama)
  const statsOverview = { totalDocs: 4, activeDocs: 3, inactiveDocs: 1, totalUsers: 2, lastSync: "2026-05-04 13:45 WIB" };
  const mostAsked = [ { text: "Berapa biaya spp jurusan Informatika?", count: 12 }, { text: "Kapan batas akhir pendaftaran tahun ini?", count: 9 }, { text: "Apakah ada beasiswa jalur prestasi?", count: 7 }, { text: "Cara daftar online bagaimana?", count: 6 }, { text: "Syarat masuk DKV pakai portofolio apa saja?", count: 2 } ];
  const recentQueries = [ { user: "Budi Santoso", query: "berapa biaya kuliah sib?", time: "5 days ago" }, { user: "Siti Aminah", query: "Berapa sks semester 1 sib?", time: "12 days ago" } ];
  const recentDocs = [ { title: "Brosur_PMB_2026.pdf", type: "PDF", time: "2 hours ago" }, { title: "FAQ_Update_Mei.docx", type: "DOCX", time: "5 hours ago" }, { title: "Biaya_Kuliah.xlsx", type: "Excel", time: "1 day ago" } ];
  const systemLogs = [ { type: "WARNING", message: "High latency on Vector DB", time: "10:02 AM" }, { type: "ERROR", message: "Failed to parse User UUID", time: "09:15 AM" }, { type: "INFO", message: "Knowledge base sync complete", time: "08:00 AM" } ];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-sm text-gray-600">Overview & Analytics of Agent PMB</p>
      </div>

      {/* Statistics Overview */}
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
              <p className="text-xs text-gray-500 mt-1">Users registered</p>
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

      {/* Agent Performance & Charts */}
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
          {/* <div className="p-5 rounded-2xl shadow-sm border border-purple-100 bg-gradient-to-br from-purple-50 to-white">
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
          </div> */}
          <div className="p-5 rounded-2xl shadow-sm border border-rose-100 bg-gradient-to-br from-rose-50 to-white">
             <div className="flex justify-between items-start">
               <div>
                 <p className="text-sm font-semibold text-rose-600 mb-1">Unanswered Questions</p>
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
              <select 
                value={chartFilter}
                onChange={(e) => setChartFilter(e.target.value)}
                className="text-sm border border-gray-200 text-gray-600 rounded-lg p-1.5 focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="Today">Today</option>
                <option value="This Week">This Week</option>
                <option value="This Month">This Month</option>
              </select>
            </div>
            
            {/* Implementasi Area Chart */}
            <div className="flex-1 w-full min-h-[250px] pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={currentChartData}
                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.8}/> {/* Indigo-600 */}
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <Tooltip 
                    cursor={{ stroke: '#4f46e5', strokeWidth: 2 }}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="uv" stroke="#4f46e5" fillOpacity={1} fill="url(#colorUv)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Most Asked Questions (tetap sama) */}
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

      {/* Recent Activities (tetap sama) */}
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
            <h3 className="text-sm font-bold text-gray-800 mb-4">Latest User Question</h3>
            <ul className="space-y-3">
              {recentQueries.map((q, idx) => (
                <li key={idx} className="flex flex-col pb-2 border-b border-gray-50 last:border-0 last:pb-0">
                  <span className="text-sm font-medium text-gray-700 truncate">"{q.query}"</span>
                  <span className="text-xs text-gray-400 mt-1">by <span className="text-indigo-500 font-semibold">{q.user}</span> • {q.time}</span>
                </li>
              ))}
            </ul>
          </div>
          {/* <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2"><FiTerminal className="text-indigo-500"/> System Logs</h3>
            <ul className="space-y-3 font-mono text-xs">
              {systemLogs.map((log, idx) => (
                <li key={idx} className="flex flex-col pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                  <div className="flex justify-between items-center mb-1">
                    <span className={`px-2 py-0.5 rounded font-bold ${ log.type === 'ERROR' ? 'bg-rose-100 text-rose-600' : log.type === 'WARNING' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600' }`}> {log.type} </span>
                    <span className="text-gray-400 font-sans">{log.time}</span>
                  </div>
                  <span className="text-gray-600 break-words mt-1">{log.message}</span>
                </li>
              ))}
            </ul>
          </div> */}
        </div>
      </section>
    </div>
  );
}