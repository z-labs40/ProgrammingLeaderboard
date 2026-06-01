"use client";

import { Search, Bell, Menu, User, Settings, LogOut, ChevronDown } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Navbar({ onMenuClick, isStudentPortal = false }: { onMenuClick?: () => void, isStudentPortal?: boolean }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const router = useRouter();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white/80 px-4 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/80 sm:px-6">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="rounded-md p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-50 md:hidden"
        >
          <Menu className="h-5 w-5" />
          <span className="sr-only">Toggle Sidebar</span>
        </button>
      </div>

      <div className="flex flex-1 items-center justify-end gap-4 md:justify-between md:ml-8">
        <div className="hidden max-w-md flex-1 md:block">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500 dark:text-gray-400" />
            <input
              type="text"
              placeholder="Search students, departments, or contests..."
              className="w-full rounded-full border border-gray-200 bg-gray-50 py-2 pl-9 pr-4 text-sm outline-none transition-colors focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-gray-800 dark:bg-gray-900 dark:focus:border-indigo-400 dark:focus:ring-indigo-400"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="relative rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-50">
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-red-500"></span>
          </button>

          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-2 rounded-full border border-gray-200 p-1 pr-3 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-900"
            >
              <Image
                src="https://i.pravatar.cc/150?u=admin"
                alt="User profile"
                width={28}
                height={28}
                className="h-7 w-7 rounded-full object-cover"
              />
              <span className="hidden text-sm font-medium md:block">
                {isStudentPortal ? "Student" : "Admin"}
              </span>
              <ChevronDown className="hidden h-4 w-4 text-gray-500 md:block" />
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-xl border border-gray-200 bg-white p-1 shadow-lg dark:border-gray-800 dark:bg-gray-950">
                <div className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400">
                  Signed in as<br />
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    {isStudentPortal ? "student@coderank.com" : "admin@coderank.com"}
                  </span>
                </div>
                <div className="my-1 h-px bg-gray-200 dark:bg-gray-800" />
                <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800">
                  <User className="h-4 w-4" /> Profile
                </button>
                <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800">
                  <Settings className="h-4 w-4" /> Settings
                </button>
                <div className="my-1 h-px bg-gray-200 dark:bg-gray-800" />
                <button 
                  onClick={() => router.push(isStudentPortal ? '/student/login' : '/login')}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/50"
                >
                  <LogOut className="h-4 w-4" /> Log out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
