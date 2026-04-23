"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // dummy
    if (username === "admin" && password === "123") {
      localStorage.setItem("admin_token", "ok");
      router.push("/dashboard");
    } else {
      alert("Username / password salah");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-200">
      <div className="bg-white lg:w-1/4 sm:w-3/5 p-8 shadow-lg sm:rounded-2xl border-">
        <h2 className="text-2xl font-bold mb-2 text-center">Login</h2>
        <h2 className="text-xs font-medium text-gray-600
         mb-6 text-center">Knowledge Base Management for   <span className="text-indigo-700 font-semibold">Agent PMB</span></h2>
        <input 
        onChange={(e) => setUsername(e.target.value)} className="w-full px-6 py-3 rounded-lg     font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white" type="text" placeholder="Username" />
        <input
        onChange={(e) => setPassword(e.target.value)}
        className="w-full px-6 py-3 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5" type="password" placeholder="Password"/>
        <button className="mt-5 tracking-wide font-semibold bg-indigo-500 text-gray-100 w-full py-3 rounded-lg hover:bg-indigo-700 transition-all duration-300 ease-in-out flex items-center justify-center focus:shadow-outline focus:outline-none" 
        onClick={handleLogin}>
        Login
        </button>
      </div>
    </div>
  );
}