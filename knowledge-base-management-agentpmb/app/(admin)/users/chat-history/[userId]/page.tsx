"use client";
import { useState } from "react";
import { 
  FiUser, 
  FiCpu, 
  FiChevronLeft, 
  FiClock, 
  FiCalendar, 
  FiMoreVertical
} from "react-icons/fi";
import { BotMessageSquare } from "lucide-react";

export default function UserChatSessions() {
  const userInfo = {
    id: "USR-2026-001",
    name: "Budi Santoso",
  };

  // Generate 15 Dummy Sessions agar list-nya panjang dan bisa di-scroll
  const sessions = Array.from({ length: 1 }, (_, i) => ({
    id: `b79d2b23-28c9-43c3-${90 - i}`,
    date: `${15 - (i % 15)} April 2026`,
    time: `09:${i < 10 ? '0'+i : i} PM`,
    preview: i % 2 === 0 ? "Berapa biaya pendaftaran?" : "Kapan gelombang 1 ditutup?",
  }));

  // Dummy Chat Details
  const chatDetails: Record<string, { role: string; text: string; time: string }[]> = {
    "SES-8823490": [
      { role: "bot", text: "Halo Budi! Ada yang bisa saya bantu terkait PMB?", time: "09:04 PM" },
      { role: "user", text: "Halo, saya mau tanya.", time: "09:04 PM" },
      { role: "bot", text: "Halo Budi! Ada yang bisa saya bantu terkait PMB?", time: "09:04 PM" },
      { role: "user", text: "Berapa biaya pendaftaran?", time: "09:04 PM" },
      { role: "bot", text: "Biaya pendaftaran untuk tahun 2026 adalah Rp 500.000. Kamu bisa membayar melalui transfer bank.", time: "09:31 PM" },
      { role: "user", text: "Oke, terima kasih infonya.", time: "09:32 PM" },
      { role: "bot", text: "Sama-sama! Jangan ragu jika ada pertanyaan lain.", time: "10:32 AM" },
    ],
  };

  const [activeSessionId, setActiveSessionId] = useState(sessions[0].id);
  const activeChats = chatDetails[activeSessionId] || chatDetails["SES-8823490"]; 

  return (
    // 1. KUNCI TINGGI MUTLAK: Menggunakan 80vh (80% tinggi layar).
    // Ini memastikan halaman luar (dashboard) tidak ikut ke-scroll.
    <div className="flex flex-col h-[80vh] w-full">
      
      {/* HEADER: Flex-none agar tingginya tetap (tidak menyusut) */}
      <div className="flex-none flex items-center gap-4 mb-6">
        <button className="p-2 hover:bg-gray-100 rounded-xl transition cursor-pointer text-gray-600 bg-white shadow-sm border border-gray-200">
          <FiChevronLeft size={24} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Sessions</h1>
          <p className="text-sm text-gray-600">
            Viewing history for <span className="font-semibold text-indigo-600">{userInfo.name}</span>
          </p>
        </div>
      </div>

      {/* 2. SPLIT LAYOUT WRAPPER: min-h-0 sangat penting agar tidak overlapping */}
      <div className="flex flex-1 flex-row gap-6 min-h-0">
        
        {/* ===================== KIRI: LIST SESSION ===================== */}
        <div className="w-1/3 flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 min-h-0 overflow-hidden">
          
          {/* Header Panel Kiri dengan BotMessageSquare */}
          <div className="flex-none p-4 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between">
            <h2 className="font-bold text-gray-900 flex items-center gap-2 text-sm">
              Chat Sessions
            </h2>
          </div>

          {/* 3. SCROLL AREA KIRI: flex-1 dan hide-scrollbar */}
          <div className="flex-1 overflow-y-auto hide-scrollbar p-3 space-y-2 bg-white">
            {sessions.map((session) => (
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
                  <span className={`text-xs font-mono font-semibold ${activeSessionId === session.id ? "text-indigo-700" : "text-gray-500"}`}>
                    {session.id}
                  </span>
                  <span className="text-[10px] text-gray-400 flex items-center gap-1">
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
            ))}
          </div>
        </div>

        {/* ===================== KANAN: CHAT TRANSCRIPT ===================== */}
        <div className="w-2/3 flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 min-h-0 overflow-hidden">
          
          {/* Header Panel Kanan */}
          <div className="flex-none p-4 bg-white border-b border-gray-100 flex justify-between items-center shadow-sm z-10">
            <div>
              <h3 className="font-bold text-gray-900 text-sm">Chat Transcript</h3>
              <p className="text-[11px] text-gray-500 font-mono mt-0.5">ID: {activeSessionId}</p>
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition text-gray-500 cursor-pointer">
              <FiMoreVertical size={20} />
            </button>
          </div>

          <div className="flex-none py-2 bg-gray-50/80 border-b border-gray-100 flex justify-center">
            <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-[10px] text-gray-500 font-medium flex items-center gap-1 shadow-sm">
              <FiCalendar /> {sessions.find(s => s.id === activeSessionId)?.date}
            </span>
          </div>
          
          {/* 4. SCROLL AREA KANAN: flex-1 dan hide-scrollbar */}
          <div className="flex-1 overflow-y-auto hide-scrollbar p-6 space-y-6 bg-gray-50/30">
            {activeChats.map((c, i) => (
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
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                      c.role === 'user' 
                        ? 'bg-indigo-600 text-white rounded-tr-none shadow-md shadow-indigo-100' 
                        : 'bg-white text-gray-800 rounded-tl-none border border-gray-200 shadow-sm'
                    }`}>
                      {c.text}
                    </div>
                    <p className="text-[10px] text-gray-400 font-medium px-1 uppercase tracking-tighter">
                      {c.time}
                    </p>
                  </div>

                </div>
              </div>
            ))}
          </div>

          {/* Footer Panel Kanan */}
          <div className="flex-none p-4 bg-white border-t border-gray-100 text-center">
             <p className="text-xs text-gray-400 flex items-center justify-center gap-2">
               <FiClock /> This session has ended. Transcripts are read-only.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}