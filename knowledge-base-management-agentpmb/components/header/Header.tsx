"use client"
import { useState, useEffect } from "react";
import Cookies from "js-cookie";

export default function Header() {
const [adminName, setAdminName] = useState("Guest Admin");
  const [adminRole, setAdminRole] = useState("Admin");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedName = Cookies.get("admin_name");
      const storedRole = Cookies.get("admin_role");

      if (storedName) setAdminName(storedName);
      if (storedRole) setAdminRole(storedRole);
    }
  }, []);

  return (
    <div className="bg-indigo-500 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] h-16 flex items-center justify-end px-10 rounded-bottom-lg">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="h-8 w-8 rounded-full bg-white text-indigo-500 flex items-center justify-center font-bold text-sm ml-2">
            {adminName !== "Loading..." ? adminName.charAt(0).toUpperCase() : "A"}
          </div>
          <div className="text-xs text-white">
            <p className="font-semibold">{adminName}</p>
            <p className="text-xs font-light">{adminRole}</p>
          </div>
        </div>
      </div>
    </div>
  )
}