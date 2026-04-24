"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { IoCloudUploadOutline } from "react-icons/io5";

export default function UploadPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [type, setType] = useState("PDF");

  const handleSubmit = () => {
    // dummy submit
    alert(`Document "${title}" of type ${type} uploaded!`);
    router.push("/dashboard");
  }

  return(
    <div>
      <h1 className="text-2xl font-bold">Upload Document</h1>
      <h1 className="text-sm text-gray-600 mb-6">Add new knowledge for AI Agent</h1>

      <div className="bg-white p-6 rounded-2xl shadow-sm w-full max-w-md">
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Document Title</label>
            <input type="text"
              placeholder="e.g., Brosur PMB 2026"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all required"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Document Type</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-xl text-sm bg-white cursor-pointer focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all required"
            value={type}
            onChange={(e) => setType(e.target.value)}
            >
              <option value="PDF">PDF</option>
              <option value="IMG">Image</option>
              <option value="TXT">TXT</option>
              <option value="DOCX">DOCX</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Upload File</label>
            <div className="relative border-2 border-dashed border-gray-300 rounded-xl p-10 flex flex-col items-center justify-center text-center hover:bg-indigo-50 hover:border-indigo-400 transition-all cursor-pointer group">
              <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
              <div className="bg-indigo-100 p-3 rounded-full mb-3 group-hover:scale-110 transition-transform">
                <IoCloudUploadOutline className="text-3xl text-indigo-500" />
              </div>
              <p className="text-sm font-semibold text-gray-800">Click to upload or drag and drop</p>
              <p className="text-xs text-gray-500 mt-1">PDF. DOCX, TXT or Image (Max 10MB)</p>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <button className="px-5 py-2 rounded-xl text-sm font-semibold text-gray-600 hover:bg-red-500 hover:text-white transition-all cursor-pointer border border-gray-300"
            type="button"
            onClick={() => router.push("/dashboard")}
            >
              Cancel
            </button>
            <button className="font-semibold px-5 py-2 bg-indigo-500 text-white text-sm rounded-xl hover:bg-indigo-600 transition-all cursor-pointer shadow-md shadow-indigo-500/20"
            type="submit"
            onClick={handleSubmit}
            >
              Submit
            </button>
          </div>
        </form>
      </div>

    </div>
  )
}