import Cookies from "js-cookie"

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"

const getAuthHeaders = (isFormData = false) => {
  const headers: any = {}
  const token = Cookies.get("admin_token")
  if (token) {
    headers["Authorization"] = `Bearer ${token}`
  }
  if (!isFormData) {
    headers["Content-Type"] = "application/json"
  }
  return headers
}

export const dashboardService = {
  getDashboardAnalytics: async () => {
    const response = await fetch(`${BASE_URL}/admin/dashboard/`, {
      method: "GET",
      headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error("Gagal mengambil data dashboard");
    return await response.json();
  }
}

export const costAnalyticsService = {
  getMonthlyTokenReport: async (year: number, month: number) => {
    try {
      const response = await fetch(
        `${BASE_URL}/admin/cost-analytics/token-usage/monthly?year=${year}&month=${month}`,
        {
          method: "GET",
          headers: getAuthHeaders(),
        }
      )
      if (!response.ok) throw new Error("Gagal mengambil laporan penggunaan token")
      return await response.json()
    } catch (error: any) {
      throw new Error(error.message || "An error occurred while fetching token usage report")
    }
  },
}

export const authService = {
  loginAdmin: async (username: string, password: string) => {
    try {
      const formData = new URLSearchParams()
      formData.append("username", username)
      formData.append("password", password)

      const response = await fetch(`${BASE_URL}/auth/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: formData,
      })

      const data = await response.json()
      if (!response.ok) {
        if (Array.isArray(data.detail)) {
          throw new Error(`Validasi Error: ${data.detail[0].msg} at section ${data.detail[0].loc.join(" -> ")}`)
        }
        throw new Error(data.detail || "An error occurred during login")
      }

      Cookies.set("admin_token", data.access_token, { expires: 7, secure: true })
      Cookies.set("admin_name", data.name)
      Cookies.set("admin_role", data.role === 1 ? "Admin" : "User")

      return data
    } catch (error: any) {
      throw new Error(error.message || "Failed to connect to server")
    }
  },

  logout: () => {
    Cookies.remove("admin_token")
    Cookies.remove("admin_name")
    Cookies.remove("admin_role")
    window.location.href = "/login" 
  },
}

export const documentService = {
  getAllDocuments: async (
    search = "",
    type = "",
    status = "",
    processing_status = "" ) => {
    try {
      const params = new URLSearchParams()

      if (search) params.append("search", search)
      if (type && type !== "All") params.append("type", type)
      if (status && status !== "All") params.append("status", status)
      if (processing_status && processing_status !== "All") {
        params.append("processing_status", processing_status)
      }

      const queryString = params.toString()

      const url = queryString
        ? `${BASE_URL}/admin/documents/getAll?${queryString}`
        : `${BASE_URL}/admin/documents/getAll`

      const response = await fetch(url, {
        method: "GET",
        headers: getAuthHeaders(),
      })

      if (!response.ok)
        throw new Error("Failed to fetch documents")

      return await response.json()

    } catch (error: any) {
      throw new Error(error.message)
    }
  },

uploadDocument: async (formData: FormData) => {
    try {
      const response = await fetch(`${BASE_URL}/admin/documents/upload`, {
        method: "POST",
        headers: getAuthHeaders(true),
        body: formData,
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.detail || "Failed to upload document")
      return data
    } catch (error: any) {
      throw new Error(error.message)
    }
  },


  deleteDocument: async (docId: number) => {
    try {
      const response = await fetch(`${BASE_URL}/admin/documents/${docId}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      })

      if (!response.ok) throw new Error("Failed to delete document")
      return true
    } catch (error: any) {
      throw new Error(error.message)
    }
  },

  getDocumentById: async (id: string) => {
    const response = await fetch(`${BASE_URL}/admin/documents/${id}`, {
      headers: getAuthHeaders(),
    })
    return await response.json()
  },

  updateDocument: async (id: string, title: string, type: string, status: number) => {
    const response = await fetch(
      `${BASE_URL}/admin/documents/${id}?title=${encodeURIComponent(title)}&type=${type}&status=${status}`, 
      {
        method: "PATCH",
        headers: getAuthHeaders(),
        body: JSON.stringify({ title, type, status }),
      }
    )
    if (!response.ok) throw new Error("Failed to update document")
    return await response.json()
  }

}

export const logService = {
  getMostAskedQuestions: async () => {
    try {
      const response = await fetch(`${BASE_URL}/admin/logs/most-asked-questions`, {
        method: "GET",
        headers: getAuthHeaders(),
      });

      if (!response.ok) throw new Error("Failed to fetch most asked questions logs");
      return await response.json();
    } catch (error: any) {
      throw new Error(error.message || "An error occurred while fetching question logs");
    }
  },

  getRecentUpdates: async () => {
    try {
      const response = await fetch(`${BASE_URL}/admin/logs/recent-updates`, {
        method: "GET",
        headers: getAuthHeaders(),
      });

      if (!response.ok) throw new Error("Failed to fetch recent updates logs");
      return await response.json();
    } catch (error: any) {
      throw new Error(error.message || "An error occurred while fetching update logs");
    }
  },

  getRecentUploads: async () => {
    try {
      const response = await fetch(`${BASE_URL}/admin/logs/recent-uploads`, {
        method: "GET",
        headers: getAuthHeaders(),
      });

      if (!response.ok) throw new Error("Failed to fetch recent uploads logs");
      return await response.json();
    } catch (error: any) {
      throw new Error(error.message || "An error occurred while fetching upload logs");
    }
  }
}

export const userService = {
  getAllUsers: async () => {
    try {
      const response = await fetch(`${BASE_URL}/admin/users/`, {
        method: "GET",
        headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error("Failed to fetch users");
      return await response.json();
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  toggleUserStatus: async (userId: number) => {
    try {
      const response = await fetch(`${BASE_URL}/admin/users/${userId}/status`, {
        method: "PATCH",
        headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error("Gagal mengubah status user");
      return await response.json();
    } catch (error: any) {
      throw new Error(error.message);
    }
  }
}

export const chatService = {
  getChatHistory: async () => {
    try {
      const response = await fetch(`${BASE_URL}/admin/chats/history`, {
        method: "GET",
        headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error("Gagal mengambil data riwayat chat");
      return await response.json();
    } catch (error: any) {
      throw new Error(error.message);
    }
  },
  getUserSessions: async (userId: string | null, guestId: string | null) => {
    try {
      const params = new URLSearchParams();
      if (userId) params.append("user_id", userId);
      if (guestId) params.append("guest_id", guestId);

      const response = await fetch(`${BASE_URL}/admin/chats/sessions?${params.toString()}`, {
        method: "GET",
        headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error("Gagal mengambil data session user");
      return await response.json();
    } catch (error: any) {
      throw new Error(error.message);
    }
  }
}
