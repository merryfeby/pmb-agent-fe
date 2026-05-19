"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { IoCloudUploadOutline, IoCheckmarkCircleOutline } from "react-icons/io5"
import { documentService } from "@/lib/api" 

export default function UploadPage() {
  const router = useRouter()
  const [title, setTitle] = useState("")
  const [type, setType] = useState("PDF")
  
  const [file, setFile] = useState<File | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault() // prevent default form submission behavior
    setErrorMsg("")

    if (!title.trim()) return setErrorMsg("Title cannot be empty")
    if (!file) return setErrorMsg("Please select a file to upload")

    setIsLoading(true)

    try {
      const formData = new FormData()
      formData.append("title", title)
      formData.append("doc_type", type)
      formData.append("file", file)

      const response = await documentService.uploadDocument(formData)
      
      setSuccessMessage(response.message)
      setShowModal(true)
      
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to upload document")
    } finally {
      setIsLoading(false)
    }
  }

  return(
    <div>
      <h1 className="text-2xl font-bold">Upload Document</h1>
      <h1 className="text-sm text-gray-600 mb-6">Add new knowledge for AI Agent</h1>

      <div className="bg-white p-6 rounded-2xl shadow-sm w-full max-w-md">
        <form className="space-y-6" onSubmit={handleSubmit}>
          
          {errorMsg && (
            <div className="p-3 text-sm text-red-600 bg-red-50 rounded-xl border border-red-100">
              {errorMsg}
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Document Title</label>
            <input type="text"
              placeholder="e.g., Brosur PMB 2026"
              value={title}
              disabled={isLoading}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all required"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Document Type</label>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-xl text-sm bg-white cursor-pointer focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all required"
              value={type}
              disabled={isLoading}
              onChange={(e) => setType(e.target.value)}>
              <option value="PDF">PDF</option>
              <option value="IMG">Image</option>
              <option value="TXT">TXT</option>
              <option value="DOCX">DOCX</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Upload File</label>
            <div className="relative border-2 border-dashed border-gray-300 rounded-xl p-10 flex flex-col items-center justify-center text-center hover:bg-indigo-50 hover:border-indigo-400 transition-all cursor-pointer group">
              <input 
                type="file" 
                disabled={isLoading}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    setFile(e.target.files[0])
                    setErrorMsg("") 
                  }
                }}
                accept=".pdf,.docx,.txt,image/jpeg,image/png,image/webp"
              />
              <div className="bg-indigo-100 p-3 rounded-full mb-3 group-hover:scale-110 transition-transform">
                <IoCloudUploadOutline className="text-3xl text-indigo-500" />
              </div>
          
              {file ? (
                <p className="text-sm font-semibold text-indigo-600 truncate max-w-[200px]">{file.name}</p>
              ) : (
                <>
                  <p className="text-sm font-semibold text-gray-800">Click to upload or drag and drop</p>
                  <p className="text-xs text-gray-500 mt-1">PDF, DOCX, TXT or Image (Max 10MB)</p>
                </>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <button className="px-5 py-2 rounded-xl text-sm font-semibold text-gray-600 hover:bg-red-500 hover:text-white transition-all cursor-pointer border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
              type="button"
              onClick={() => router.push("/dashboard")}
              disabled={isLoading}>Cancel
            </button>
            <button className="flex items-center justify-center gap-2 font-semibold px-5 py-2 bg-indigo-500 text-white text-sm rounded-xl hover:bg-indigo-600 transition-all cursor-pointer shadow-md shadow-indigo-500/20 disabled:opacity-70 disabled:cursor-not-allowed"
              type="submit"
              disabled={isLoading}>{isLoading ? "Uploading..." : "Submit"}
            </button>
          </div>
        </form>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm transition-opacity">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full mx-4 shadow-2xl text-center flex flex-col items-center animate-in fade-in zoom-in duration-200">
            <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-6">
              <IoCheckmarkCircleOutline className="h-12 w-12 text-green-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Upload Successful!</h3>
            <p className="text-sm text-gray-500 mb-8">{successMessage}</p>
            <button
              onClick={() => router.push("/knowledge/alldocuments")}
              className="w-full bg-indigo-500 text-white rounded-xl py-3 text-sm font-bold hover:bg-indigo-600 transition-all shadow-md shadow-indigo-500/20">Continue to Documents
            </button>
          </div>
        </div>
      )}
    </div>
  )
}