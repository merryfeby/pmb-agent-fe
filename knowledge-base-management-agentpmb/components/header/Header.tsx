"use client"
import { useRouter } from "next/router"

export default function Header() {
  // const router = useRouter();

  return (
    <div className="bg-indigo-500 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] h-16 flex items-center justify-end px-10 rounded-bottom-lg">
      {/* <h1 className="font-semibold text-gray-700">
        Dashboard
      </h1> */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="text-xs text-white">
            <p className="font-semibold">Admin PMB 1</p>
            <p className="text-xs font-light">Admin</p>
          </div>
        </div>
      </div>
    </div>
  )
}