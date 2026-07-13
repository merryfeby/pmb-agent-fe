"use client"
import { useState, useEffect } from "react"
import {
  FiDollarSign, FiCpu, FiTrendingUp, FiTarget,
  FiBarChart2, FiCalendar
} from "react-icons/fi"
import { costAnalyticsService } from "@/lib/api"
import "../../../../styles/globals.css"

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
]

const AGENT_LABELS: Record<string, string> = {
  guardrail: "Guardrail Agent",
  pmb: "PMB Assistant Agent",
  embedding: "Search Embedding",
  ingestion_ocr: "Document OCR (Ingestion)",
  ingestion_embedding: "Document Embedding (Ingestion)",
}

function formatIDR(value: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value)
}

function formatUSD(value: number) {
  return `$${value.toFixed(4)}`
}

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value)
}

export default function CostAnalyticsPage() {
  const now = new Date()
  const [year, setYear] = useState(now.getFullYear())
  const [month, setMonth] = useState(now.getMonth() + 1)
  const [isLoading, setIsLoading] = useState(true)
  const [report, setReport] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchReport = async () => {
      try {
        setIsLoading(true)
        setError(null)
        const data = await costAnalyticsService.getMonthlyTokenReport(year, month)
        setReport(data)
      } catch (err: any) {
        setError(err.message || "Failed to load report")
      } finally {
        setIsLoading(false)
      }
    }
    fetchReport()
  }, [year, month])

  const summary = report?.summary
  const breakdown = report?.breakdown_by_agent || []

  return (
    <div className="space-y-10 relative">
      {isLoading && (
        <div className="absolute inset-0 bg-white/60 z-50 flex items-center justify-center rounded-xl backdrop-blur-sm">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600"></div>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Cost Analytics</h1>
          <p className="text-sm text-gray-600">Token Usage & Cost Projection</p>
        </div>
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2 shadow-sm">
          <FiCalendar className="text-indigo-500" />
          <select
            value={month}
            onChange={(e) => setMonth(Number(e.target.value))}
            className="text-sm text-gray-700 focus:outline-none cursor-pointer bg-transparent"
          >
            {MONTH_NAMES.map((name, idx) => (
              <option key={idx} value={idx + 1}>{name}</option>
            ))}
          </select>
          <select
            value={year}
            onChange={(e) => setYear(Number(e.target.value))}
            className="text-sm text-gray-700 focus:outline-none cursor-pointer bg-transparent border-l border-gray-200 pl-2"
          >
            {[year - 1, year, year + 1].map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-sm text-red-600">
          {error}
        </div>
      )}

      {!error && summary && (
        <>
          <section>
            <h2 className="text-lg font-bold text-gray-700 border-b border-gray-200 pb-2 mb-4 flex items-center gap-2">
              <FiBarChart2 className="text-indigo-500" /> Monthly Summary
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl shadow-sm border border-blue-100 bg-gradient-to-br from-blue-50 to-white flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-blue-600 mb-1">Total Requests</p>
                  <h2 className="text-3xl font-extrabold text-gray-800">{formatNumber(summary.total_requests)}</h2>
                  <p className="text-xs text-gray-500 mt-1">{formatNumber(summary.total_tokens)} total tokens</p>
                </div>
                <div className="p-3 bg-blue-600 text-white rounded-full shadow-lg shadow-blue-200">
                  <FiCpu className="text-2xl" />
                </div>
              </div>

              <div className="p-5 rounded-2xl shadow-sm border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-emerald-600 mb-1">Actual Cost</p>
                  <h2 className="text-2xl font-extrabold text-gray-800">{formatUSD(summary.actual_cost_usd)}</h2>
                  <p className="text-xs text-gray-500 mt-1">{formatIDR(summary.actual_cost_idr)}</p>
                </div>
                <div className="p-3 bg-emerald-500 text-white rounded-full shadow-lg shadow-emerald-200">
                  <FiDollarSign className="text-2xl" />
                </div>
              </div>

              <div className="p-5 rounded-2xl shadow-sm border border-amber-100 bg-gradient-to-br from-amber-50 to-white flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-amber-600 mb-1">Projected Cost</p>
                  <h2 className="text-2xl font-extrabold text-gray-800">{formatUSD(summary.projected_month_end_cost_usd)}</h2>
                  <p className="text-xs text-gray-500 mt-1">{formatIDR(summary.projected_month_end_cost_idr)}</p>
                </div>
                <div className="p-3 bg-amber-500 text-white rounded-full shadow-lg shadow-amber-200">
                  <FiTrendingUp className="text-2xl" />
                </div>
              </div>

              <div className="p-5 rounded-2xl shadow-sm border border-gray-200 bg-gradient-to-br from-gray-50 to-white flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-600 mb-1">Prompt / Output Tokens</p>
                  <h2 className="text-lg font-bold text-gray-800 mt-1">{formatNumber(summary.total_prompt_tokens)} in</h2>
                  <p className="text-xs text-gray-500 mt-1">{formatNumber(summary.total_candidates_tokens)} out</p>
                </div>
                <div className="p-3 bg-gray-600 text-white rounded-full shadow-lg shadow-gray-200">
                  <FiTarget className="text-2xl" />
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-700 border-b border-gray-200 pb-2 mb-4 flex items-center gap-2">
              <FiCpu className="text-indigo-500" />Component Breakdown
            </h2>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-left text-gray-500 text-xs uppercase tracking-wider">
                    <th className="px-6 py-3 font-semibold">Component</th>
                    <th className="px-6 py-3 font-semibold">Model</th>
                    <th className="px-6 py-3 font-semibold text-right">Requests</th>
                    <th className="px-6 py-3 font-semibold text-right">Total Tokens</th>
                    <th className="px-6 py-3 font-semibold text-right">Estimated Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {breakdown.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-8 text-center text-gray-400">
                        No data available for this period.
                      </td>
                    </tr>
                  ) : (
                    breakdown.map((item: any, idx: number) => (
                      <tr key={idx} className="border-t border-gray-50">
                        <td className="px-6 py-4 font-semibold text-gray-800">
                          {AGENT_LABELS[item.agent_name] || item.agent_name}
                        </td>
                        <td className="px-6 py-4 text-gray-500">{item.model_name}</td>
                        <td className="px-6 py-4 text-right text-gray-700">{formatNumber(item.request_count)}</td>
                        <td className="px-6 py-4 text-right text-gray-700">{formatNumber(item.total_tokens)}</td>
                        <td className="px-6 py-4 text-right font-semibold text-indigo-600">
                          {formatUSD(item.estimated_cost_usd)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-400 mt-3">
              Projection is calculated linearly based on the running month's average daily cost. Pricing follows official Gemini API rates for this period.
            </p>
          </section>
        </>
      )}
    </div>
  )
}