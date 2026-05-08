"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/lib/api"; 
import Cookies from "js-cookie";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");
    setIsLoading(true);

    try {
      const data = await authService.loginAdmin(username, password);

      Cookies.set("admin_token", data.access_token);
      Cookies.set("admin_name", data.name);
      Cookies.set("admin_role", data.role === 1 ? "Admin" : "User");
      
      router.push("/dashboard"); 
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-200">
      <div className="bg-white lg:w-1/4 sm:w-3/5 p-8 shadow-lg sm:rounded-2xl">
        <h2 className="text-2xl font-bold mb-2 text-center">Login</h2>
        <h2 className="text-xs font-medium text-gray-600 mb-6 text-center">
          Knowledge Base Management for <span className="text-indigo-700 font-semibold">Agent PMB</span>
        </h2>
        
        {error && (
          <div className="mb-4 text-sm text-red-600 bg-red-100 p-3 rounded-lg text-center">
            {error}
          </div>
        )}

        <input 
          onChange={(e) => setUsername(e.target.value)} 
          className="w-full px-6 py-3 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white" 
          type="text" 
          placeholder="Username" 
          disabled={isLoading}
        />
        <input
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-6 py-3 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5" 
          type="password" 
          placeholder="Password"
          disabled={isLoading}
          onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
        />
        
        <button 
          className={`mt-5 tracking-wide font-semibold text-gray-100 w-full py-3 rounded-lg transition-all duration-300 ease-in-out flex items-center justify-center focus:shadow-outline focus:outline-none ${isLoading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-500 hover:bg-indigo-700'}`}
          onClick={handleLogin}
          disabled={isLoading}
        >
          {isLoading ? "Loading..." : "Login"}
        </button>
      </div>
    </div>
  );
}