"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { documentService } from "@/lib/api"
import { id } from "date-fns/locale/id"

export default function EditDocumentPage() {
  const { doc_id } = useParams()
  const router = useRouter()
  
  const [title, setTitle] = useState("")
  const [type, setType] = useState("PDF")
  const [status, setStatus] = useState(1)
  
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [errorMsg, setErrorMsg] = useState("")

  useEffect(() => {
    const loadDocumentData = async () => {
      try {
        setIsLoading(true)
        const response = await documentService.getDocumentById(doc_id as string)
        
        if (response && response.data) {
          const docData = response.data
          setTitle(docData.title)
          setType(docData.type || "PDF")
          setStatus(docData.status)
        }
       
      } catch (error: any) {
        setErrorMsg("Failed to load document data: " + error.message)
      } finally {
        setIsLoading(false)
      }
    }
    loadDocumentData()
  }, [doc_id])

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return setErrorMsg("Title cannot be empty")

    setIsSaving(true)
    setErrorMsg("")
    
    try {
      await documentService.updateDocument(doc_id as string, title, type, status)
      router.push("/knowledge/alldocuments") 
    } catch (error: any) {
      setErrorMsg(error.message || "Failed to update document")
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="p-12 text-center text-gray-500">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500 mx-auto mb-3"></div>
        Loading document details...
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-md">
      <div>
        <h1 className="text-2xl font-bold">Edit Document</h1>
        <p className="text-sm text-gray-600">Update file informations</p>
      </div>
      
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <form onSubmit={handleUpdate} className="space-y-5">
          
          {errorMsg && (
            <div className="p-3 text-sm text-red-600 bg-red-50 rounded-xl border border-red-100">
              {errorMsg}
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">File Name / Title</label>
            <input 
              type="text"
              value={title}
              disabled={isSaving}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
              placeholder="e.g., Brosur PMB 2026"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">File Type</label>
            <select 
              value={type}
              disabled={isSaving}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-xl text-sm bg-white cursor-pointer focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all"
            >
              <option value="PDF">PDF</option>
              <option value="DOCX">DOCX</option>
              <option value="TXT">TXT</option>
              <option value="IMAGE">Image</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
            <select 
              value={status}
              disabled={isSaving}
              onChange={(e) => setStatus(Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-xl text-sm bg-white cursor-pointer focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
            >
              <option value={1}>Active</option>
              <option value={0}>Inactive</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <button 
              type="button"
              disabled={isSaving}
              onClick={() => router.push("/knowledge/alldocuments")}
              className="px-5 py-2 rounded-xl text-sm font-semibold text-gray-600 hover:bg-red-500 hover:text-white transition border border-gray-300 disabled:opacity-50"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={isSaving}
              className="px-5 py-2 bg-indigo-500 text-white text-sm rounded-xl font-semibold hover:bg-indigo-600 transition shadow-md shadow-indigo-500/20 disabled:opacity-70"
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
