"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { 
  FiUser, 
  FiChevronLeft, 
  FiClock, 
  FiCalendar, 
  FiMoreVertical
} from "react-icons/fi"
import { BotMessageSquare } from "lucide-react"
import { chatService } from "@/lib/api"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import rehypeRaw from "rehype-raw"
import remarkMath from "remark-math"   
import rehypeKatex from "rehype-katex" 

interface ChatMessage {
  role: string
  text: string
  time: string
}

interface ChatSession {
  id: string
  date: string
  time: string
  preview: string
  messages: ChatMessage[]
}

export default function UserChatSessions() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const userId = searchParams.get("user_id")
  const guestId = searchParams.get("guest_id")
  const userName = searchParams.get("name") || "Unknown User"

  const [sessions, setSessions] = useState<ChatSession[]>([])
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        setIsLoading(true)
        const data = await chatService.getUserSessions(userId, guestId)
        setSessions(data)
        if (data.length > 0) {
          setActiveSessionId(data[0].id) 
        }
      } catch (error: any) {
        console.error(error.message)
      } finally {
        setIsLoading(false)
      }
    }

    if (userId || guestId) {
      fetchSessions()
    } else {
      setIsLoading(false)
    }
  }, [userId, guestId])

  const activeSession = sessions.find(s => s.id === activeSessionId)
  const activeChats = activeSession?.messages || []

  return (
    <div className="flex flex-col h-[80vh] w-full">
      <div className="flex-none flex items-center gap-4 mb-6">
        <button 
          onClick={() => router.back()}
          className="p-2 hover:bg-gray-100 rounded-xl transition cursor-pointer text-gray-600 bg-white shadow-sm border border-gray-200"
        >
          <FiChevronLeft size={24} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Sessions</h1>
          <p className="text-sm text-gray-600">
            Viewing history for <span className="font-semibold text-indigo-600">{userName}</span>
          </p>
        </div>
      </div>
      <div className="flex flex-1 flex-row gap-6 min-h-0">
        <div className="w-1/3 flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 min-h-0 overflow-hidden">
          <div className="flex-none p-4 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between">
            <h2 className="font-bold text-gray-900 flex items-center gap-2 text-sm">
              Chat Sessions
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto hide-scrollbar p-3 space-y-2 bg-white">
            {isLoading ? (
              <div className="flex justify-center items-center h-32">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
              </div>
            ) : sessions.length === 0 ? (
              <p className="text-center text-gray-500 text-sm py-10">No sessions found for this user.</p>
            ) : (
              sessions.map((session) => (
                <button
                  key={session.id}
                  onClick={() => setActiveSessionId(session.id)}
                  className={`w-full text-left p-3 rounded-xl transition border cursor-pointer ${
                    activeSessionId === session.id
                      ? "bg-indigo-50 border-indigo-200 shadow-sm"
                      : "bg-white border-transparent hover:bg-gray-50 hover:border-gray-200"
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className={`text-[10px]  font-semibold truncate w-32 ${activeSessionId === session.id ? "text-indigo-700" : "text-gray-500"}`}>
                      {session.id.split('-')[0]}...
                    </span>
                    <span className="text-[10px] text-gray-400 flex items-center gap-1 shrink-0">
                      <FiCalendar /> {session.date}
                    </span>
                  </div>
                  <p className={`text-sm truncate ${activeSessionId === session.id ? "text-indigo-900 font-medium" : "text-gray-700"}`}>
                    {session.preview}
                  </p>
                  <div className="text-[10px] text-gray-400 mt-2 flex items-center gap-1">
                     <FiClock /> {session.time}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        <div className="w-2/3 flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 min-h-0 overflow-hidden">
          <div className="flex-none p-4 bg-white border-b border-gray-100 flex justify-between items-center shadow-sm z-10">
            <div>
              <h3 className="font-bold text-gray-900 text-sm">Chat Transcript</h3>
              <p className="text-[11px] text-gray-500  mt-0.5">
                ID: {activeSessionId || "N/A"}
              </p>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto hide-scrollbar p-6 space-y-6 bg-gray-50/30">
            {!isLoading && activeChats.length === 0 ? (
              <div className="flex justify-center items-center h-full text-gray-400 text-sm">
                Select a session to view transcript
              </div>
            ) : (
              activeChats.map((c, i) => (
                <div key={i} className={`flex ${c.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex gap-3 max-w-[85%] ${c.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${
                      c.role === 'user' 
                        ? 'bg-indigo-600 text-white' 
                        : 'bg-white text-indigo-600 border border-gray-200'
                    }`}>
                      {c.role === 'user' ? <FiUser size={18} /> : <BotMessageSquare size={18} />}
                    </div>
                    
                    <div className={`space-y-1 ${c.role === 'user' ? 'text-right' : 'text-left'}`}>
                      <div className={`p-4 rounded-2xl text-sm leading-relaxed overflow-x-auto ${
                      c.role === 'user' 
                        ? 'bg-indigo-600 text-white rounded-tr-none shadow-md shadow-indigo-100' 
                        : 'bg-white text-gray-800 rounded-tl-none border border-gray-200 shadow-sm'
                    }`}>
                      {c.role === 'user' ? (
                        c.text
                      ) : (
                        <ReactMarkdown 
                          remarkPlugins={[remarkGfm, remarkMath]}
                          rehypePlugins={[rehypeRaw, rehypeKatex]}
                          components={{
                            // Custom styling untuk tabel agar menyesuaikan desain Tailwind
                            table: ({node, ...props}) => <table className="min-w-full divide-y divide-gray-200 my-2 border-collapse border border-gray-200" {...props} />,
                            thead: ({node, ...props}) => <thead className="bg-gray-100" {...props} />,
                            th: ({node, ...props}) => <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border border-gray-200" {...props} />,
                            td: ({node, ...props}) => <td className="px-3 py-2 text-sm text-gray-600 border border-gray-200 whitespace-normal" {...props} />,
                            p: ({node, ...props}) => <p className="mb-2 last:mb-0" {...props} />,
                            strong: ({node, ...props}) => <strong className="font-bold text-gray-900" {...props} />,
                            ul: ({node, ...props}) => <ul className="list-disc list-inside mb-2" {...props} />,
                            ol: ({node, ...props}) => <ol className="list-decimal list-inside mb-2" {...props} />,
                            li: ({node, ...props}) => <li className="mb-1" {...props} />
                          }}
                        >
                          {c.text}
                        </ReactMarkdown>
                      )}
                    </div>
                      <p className="text-[10px] text-gray-400 font-medium px-1 uppercase tracking-tighter">
                        {c.time}
                      </p>
                    </div>

                  </div>
                </div>
              ))
            )}
          </div>

          <div className="flex-none p-4 bg-white border-t border-gray-100 text-center">
             <p className="text-xs text-gray-400 flex items-center justify-center gap-2">
               <FiClock /> This session has ended. Transcripts are read-only.
             </p>
          </div>
        </div>
      </div>
    </div>
  )
}