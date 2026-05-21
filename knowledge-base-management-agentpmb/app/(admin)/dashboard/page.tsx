"use client"
import { useState, useEffect } from "react"
import { 
  FiUsers, FiMessageSquare, FiClock, FiAlertCircle, 
  FiFileText, FiRefreshCw, FiHelpCircle, FiDatabase, 
  FiTrendingUp, FiActivity, FiTrash2, FiCheckCircle 
} from "react-icons/fi"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { dashboardService } from "@/lib/api"

export default function DashboardAnalyticsPage() {
  const [chartFilter, setChartFilter] = useState("Today")
  const [isLoading, setIsLoading] = useState(true)

  const [statsOverview, setStatsOverview] = useState({ totalDocs: 0, activeDocs: 0, inactiveDocs: 0, totalUsers: 0, lastSync: "-" })
  
  const [agentPerformance, setAgentPerformance] = useState({
    totalConversations: { today: 14, week: 53, month: 130 },
    avgResponseTime: "5.2s",
    successRate: "94.5%",
    accuracy: "98.2%",
    unanswered: { total: 17, percentage: "1.3%" },
  })

  const [chartData, setChartData] = useState<any>({
    Today: [
      { name: '08:00', uv: 10 }, { name: '10:00', uv: 25 }, { name: '12:00', uv: 35 }, { name: '14:00', uv: 45 }, { name: '16:00', uv: 20 }, { name: '18:00', uv: 5 }, { name: '20:00', uv: 5 }
    ],
    "This Week": [
      { name: 'Mon', uv: 110 }, { name: 'Tue', uv: 130 }, { name: 'Wed', uv: 160 }, { name: 'Thu', uv: 190 }, { name: 'Fri', uv: 140 }, { name: 'Sat', uv: 90 }, { name: 'Sun', uv: 70 }
    ],
    "This Month": [
      { name: 'W1', uv: 600 }, { name: 'W2', uv: 700 }, { name: 'W3', uv: 800 }, { name: 'W4', uv: 650 }, { name: 'W5', uv: 490 }
    ]
  })

  const [mostAsked, setMostAsked] = useState([
    { text: "Berapa biaya spp jurusan Informatika?", count: 12 }, { text: "Kapan batas akhir pendaftaran tahun ini?", count: 9 }, { text: "Apakah ada beasiswa jalur prestasi?", count: 7 }, { text: "Cara daftar online bagaimana?", count: 6 }
  ])

  const [recentDocs, setRecentDocs] = useState<any[]>([])
  const [lastUpdatedDocs, setLastUpdatedDocs] = useState<any[]>([])

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setIsLoading(true)
        const response = await dashboardService.getDashboardAnalytics()
        const data = response.data || response
        
        if (data) {
          if (data.statsOverview) setStatsOverview(data.statsOverview)
          if (data.agentPerformance) setAgentPerformance(data.agentPerformance)
          if (data.chartData) setChartData(data.chartData)
          if (data.mostAsked) setMostAsked(data.mostAsked)
          if (data.recentDocs) setRecentDocs(data.recentDocs)
          if (data.lastUpdatedDocs) setLastUpdatedDocs(data.lastUpdatedDocs)
        }
      } catch (error) {
        console.error("Failed to load dashboard data.", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  const currentChartData = chartData[chartFilter]

  return (
    <div className="space-y-10 relative">
      {isLoading && (
        <div className="absolute inset-0 bg-white/60 z-50 flex items-center justify-center rounded-xl backdrop-blur-sm">
           <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
        </div>
      )}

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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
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
            
            <div className="flex-1 w-full min-h-[250px] pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={currentChartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <Tooltip 
                    cursor={{ stroke: '#4f46e5', strokeWidth: 2 }}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="uv" stroke="#4f46e5" fillOpacity={1} fill="url(#colorUv)" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
            <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
              <FiHelpCircle className="text-indigo-500"/> Most Asked Questions
            </h3>
            <div className="space-y-3 flex-1 overflow-y-auto max-h-[300px] pr-2">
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
          <FiActivity className="text-indigo-500"/>Document Activities
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 lg:col-span-2">
            <h3 className="text-sm font-bold text-gray-800 mb-5">Last Updated Documents</h3>
            <div className="space-y-4">
              {lastUpdatedDocs.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">No recent updates found</p>
              ) : (
                lastUpdatedDocs.map((log, idx) => (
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
                      <p className="text-xs text-gray-400 mt-1">{log.time}</p>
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

          {/* NEW UPLOADS */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-sm font-bold text-gray-800 mb-5">New Uploads</h3>
            <ul className="space-y-4">
              {recentDocs.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">No new documents.</p>
              ) : (
                recentDocs.map((doc, idx) => (
                  <li key={idx} className="flex justify-between items-center pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-gray-800 truncate w-48">{doc.title}</span>
                      <span className="text-xs text-gray-400 mt-1">Uploaded: {doc.time}</span>
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 bg-indigo-50 text-indigo-600 rounded-lg border border-indigo-100">
                      {doc.type}
                    </span>
                  </li>
                ))
              )}
            </ul>
          </div>
          
        </div>
      </section>
    </div>
  )
}