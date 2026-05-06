// "use client";
// import { FiUser, FiCpu, FiChevronLeft, FiClock } from "react-icons/fi";

// export default function ChatDetail() {
//   const chats = [
//     { role: "user", text: "Berapa biaya pendaftaran?" },
//     { role: "bot", text: "Biaya pendaftaran untuk tahun 2026 adalah Rp 500.000." },
//   ];

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center gap-4">
//         <button className="p-2 hover:bg-gray-100 rounded-xl transition cursor-pointer text-gray-600"><FiChevronLeft size={24}/></button>
//         <div>
//           <h1 className="text-2xl font-bold">Chat Detail</h1>
//           <p className="text-sm text-gray-600">Transcript for USR-2026-001</p>
//         </div>
//       </div>

//       <div className="bg-white rounded-2xl shadow-sm border border-gray-100 min-h-[500px] flex flex-col overflow-hidden">
//         <div className="p-4 bg-gray-50/50 border-b border-gray-100 flex justify-between items-center text-[10px] text-gray-400 font-mono uppercase tracking-widest">
//           <span>Session Started</span>
//           <span className="flex items-center gap-1"><FiClock/> 10:30 AM</span>
//         </div>
        
//         <div className="flex-1 p-6 space-y-6">
//           {chats.map((c, i) => (
//             <div key={i} className={`flex ${c.role === 'user' ? 'justify-end' : 'justify-start'}`}>
//               <div className={`flex gap-3 max-w-[80%] ${c.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
//                 <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${c.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-indigo-600 border border-gray-200'}`}>
//                   {c.role === 'user' ? <FiUser size={18}/> : <FiCpu size={18}/>}
//                 </div>
//                 <div className={`p-4 rounded-2xl text-sm ${c.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none shadow-md' : 'bg-gray-100 text-gray-800 rounded-tl-none border border-gray-200'}`}>
//                   {c.text}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }
"use client";
import { FiUser, FiCpu, FiChevronLeft, FiClock } from "react-icons/fi";

export default function ChatDetail() {
  // Mock data untuk testing UI
  const chats = [
    { role: "user", text: "Berapa biaya pendaftaran?" },
    { role: "bot", text: "Biaya pendaftaran untuk tahun 2026 adalah Rp 500.000." },
  ];

  return (
    <div className="space-y-6 text-gray-200">
      {/* Header Section */}
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-gray-800 rounded-xl transition cursor-pointer text-gray-400">
          <FiChevronLeft size={24} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-black">Chat Detail</h1>
          <p className="text-sm text-gray-400">Transcript for USR-2026-001</p>
        </div>
      </div>

      {/* Main Chat Container */}
      <div className="bg-gray-900 rounded-2xl shadow-lg border border-gray-800 min-h-[500px] flex flex-col overflow-hidden">
        
        {/* Session Info Bar */}
        <div className="p-4 bg-gray-950/50 border-b border-gray-800 flex justify-between items-center text-[10px] text-gray-500 font-mono uppercase tracking-widest">
          <span>Session Started</span>
          <span className="flex items-center gap-1"><FiClock /> 10:30 AM</span>
        </div>
        
        {/* Chat Bubbles Area */}
        <div className="flex-1 p-6 space-y-6">
          {chats.map((c, i) => (
            <div key={i} className={`flex ${c.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-3 max-w-[80%] ${c.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                
                {/* Avatar */}
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  c.role === 'user' 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-gray-800 text-indigo-400 border border-gray-700'
                }`}>
                  {c.role === 'user' ? <FiUser size={18} /> : <FiCpu size={18} />}
                </div>

                {/* Message Bubble */}
                <div className={`p-4 rounded-2xl text-sm ${
                  c.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-tr-none shadow-md' 
                    : 'bg-gray-800 text-gray-200 rounded-tl-none border border-gray-700'
                }`}>
                  {c.text}
                </div>
                
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}