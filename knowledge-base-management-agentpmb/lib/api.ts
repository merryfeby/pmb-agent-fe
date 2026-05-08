// // const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

// // export const authService = {
// //   // Fungsi khusus untuk login Admin
// //   loginAdmin: async (username: string, password: string) => {
// //     try {
// //       const response = await fetch(`${BASE_URL}/auth/admin/login`, {
// //         method: "POST",
// //         headers: {
// //           "Content-Type": "application/json",
// //         },
// //         body: JSON.stringify({ username, password }),
// //       });

// //       const data = await response.json();

// //       if (!response.ok) {
// //         // Melempar error agar ditangkap oleh komponen UI
// //         throw new Error(data.detail || "Terjadi kesalahan saat login");
// //       }

// //       return data; // Berisi access_token, role, dll
// //     } catch (error: any) {
// //       throw new Error(error.message || "Gagal terhubung ke server");
// //     }
// //   },


// // };

// // lib/api.ts
// const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

// // Helper kecil untuk mengambil token dari browser dengan aman
// const getAuthHeaders = (isFormData = false) => {
//   const headers: any = {};
  
//   // Cek apakah kode sedang berjalan di browser (menghindari error SSR di Next.js)
//   if (typeof window !== "undefined") {
//     const token = localStorage.getItem("admin_token");
//     if (token) {
//       headers["Authorization"] = `Bearer ${token}`;
//     }
//   }

//   // Jika BUKAN upload file (FormData), kita wajib kasih tahu backend formatnya JSON
//   if (!isFormData) {
//     headers["Content-Type"] = "application/json";
//   }

//   return headers;
// };

// // ==========================================
// // 1. AUTH SERVICE
// // ==========================================
// export const authService = {
//   loginAdmin: async (username: string, password: string) => {
//     try {
//       const response = await fetch(`${BASE_URL}/auth/admin/login`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({ username, password }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.detail || "Terjadi kesalahan saat login");
//       }

//       return data;
//     } catch (error: any) {
//       throw new Error(error.message || "Gagal terhubung ke server");
//     }
//   },

//   logout: () => {
//     if (typeof window !== "undefined") {
//       localStorage.removeItem("admin_token");
//       localStorage.removeItem("admin_name");
//       localStorage.removeItem("admin_role");
//       window.location.href = "/"; // Paksa kembali ke halaman login
//     }
//   }
// };

// // ==========================================
// // 2. DOCUMENT SERVICE (KNOWLEDGE BASE)
// // ==========================================
// export const documentService = {
  
//   // A. Mengambil daftar dokumen (Bisa pakai search & filter)
//   getAllDocuments: async (search = "", type = "", status = "") => {
//     try {
//       // Bikin URL dengan query params (misal: ?search=brosur&type=pdf)
//       const params = new URLSearchParams();
//       if (search) params.append("search", search);
//       if (type && type !== "All Types") params.append("type", type);
//       if (status && status !== "All Status") params.append("status", status);

//       const response = await fetch(`${BASE_URL}/admin/documents?${params.toString()}`, {
//         method: "GET",
//         headers: getAuthHeaders(), // <-- Token otomatis disisipkan!
//       });

//       if (!response.ok) throw new Error("Gagal mengambil data dokumen");
//       return await response.json();
//     } catch (error: any) {
//       throw new Error(error.message);
//     }
//   },

//   // B. Mengupload dokumen baru (Menggunakan FormData karena ada file fisik)
//   uploadDocument: async (formData: FormData) => {
//     try {
//       const response = await fetch(`${BASE_URL}/admin/documents/upload`, {
//         method: "POST",
//         headers: getAuthHeaders(true), // isFormData = true, agar browser mengatur 'boundary' otomatis
//         body: formData,
//       });

//       const data = await response.json();
//       if (!response.ok) throw new Error(data.detail || "Gagal mengunggah dokumen");
//       return data;
//     } catch (error: any) {
//       throw new Error(error.message);
//     }
//   },

//   // C. Menghapus dokumen (Soft Delete)
//   deleteDocument: async (docId: number) => {
//     try {
//       const response = await fetch(`${BASE_URL}/admin/documents/${docId}`, {
//         method: "DELETE",
//         headers: getAuthHeaders(),
//       });

//       if (!response.ok) throw new Error("Gagal menghapus dokumen");
//       return true;
//     } catch (error: any) {
//       throw new Error(error.message);
//     }
//   }
// };


import Cookies from "js-cookie";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

// Helper untuk ambil Authorization header dari cookie
const getAuthHeaders = (isFormData = false) => {
  const headers: any = {};
  const token = Cookies.get("admin_token");

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  if (!isFormData) {
    headers["Content-Type"] = "application/json";
  }

  return headers;
};

// ==========================================
// 1. AUTH SERVICE
// ==========================================
export const authService = {
  // Login Admin
  loginAdmin: async (username: string, password: string) => {
    try {
      const response = await fetch(`${BASE_URL}/auth/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.detail || "Terjadi kesalahan saat login");
      }

      // Simpan token & info ke cookies
      Cookies.set("admin_token", data.access_token, { expires: 7, secure: true });
      Cookies.set("admin_name", data.name);
      Cookies.set("admin_role", data.role === 1 ? "Admin" : "User");

      return data;
    } catch (error: any) {
      throw new Error(error.message || "Gagal terhubung ke server");
    }
  },

  // Logout Admin
  logout: () => {
    Cookies.remove("admin_token");
    Cookies.remove("admin_name");
    Cookies.remove("admin_role");
    window.location.href = "/login"; // redirect ke login
  },
};

// ==========================================
// 2. DOCUMENT SERVICE (KNOWLEDGE BASE)
// ==========================================
export const documentService = {
  // A. Ambil daftar dokumen
  getAllDocuments: async (search = "", type = "", status = "") => {
    try {
      const params = new URLSearchParams();
      if (search) params.append("search", search);
      if (type && type !== "All Types") params.append("type", type);
      if (status && status !== "All Status") params.append("status", status);

      const response = await fetch(`${BASE_URL}/admin/documents?${params.toString()}`, {
        method: "GET",
        headers: getAuthHeaders(),
      });

      if (!response.ok) throw new Error("Gagal mengambil data dokumen");
      return await response.json();
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // B. Upload dokumen baru
  uploadDocument: async (formData: FormData) => {
    try {
      const response = await fetch(`${BASE_URL}/admin/documents/upload`, {
        method: "POST",
        headers: getAuthHeaders(true),
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Gagal mengunggah dokumen");
      return data;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // C. Hapus dokumen
  deleteDocument: async (docId: number) => {
    try {
      const response = await fetch(`${BASE_URL}/admin/documents/${docId}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });

      if (!response.ok) throw new Error("Gagal menghapus dokumen");
      return true;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },
};
