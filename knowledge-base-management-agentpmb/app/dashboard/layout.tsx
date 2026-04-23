import Header from "@/components/header/Header";
import Sidebar from "@/components/sidebar/Sidebar";

export default function DashboardLayout({ children }: any) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar/>
      <div className="flex-1 flex flex-col">
        <Header/>
        <main className="flex-1 p-8">{children}</main>
      </div>
    </div>
  );
}