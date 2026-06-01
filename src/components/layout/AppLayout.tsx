"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import StudentSidebar from "./StudentSidebar";
import { StudentProvider } from "@/hooks/useStudent";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  const isAuthPage = pathname === "/login" || pathname === "/signup" || pathname === "/student/login" || pathname === "/student/signup";
  const isStudentPortal = pathname === "/student" || pathname.startsWith("/student/");

  if (isAuthPage) {
    return (
      <StudentProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-sans text-gray-900 dark:text-gray-100">
          {children}
        </div>
      </StudentProvider>
    );
  }

  return (
    <StudentProvider>
      <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
        {isStudentPortal ? (
        <StudentSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      ) : (
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      )}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} isStudentPortal={isStudentPortal} />
        <main className="flex-1 overflow-y-auto overflow-x-hidden bg-gray-50/50 p-4 dark:bg-gray-950 sm:p-6 lg:p-8">
          {children}
        </main>
        </div>
      </div>
    </StudentProvider>
  );
}
