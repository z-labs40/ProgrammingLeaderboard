"use client";

import { recentContests } from "@/lib/mockData";
import { ExternalLink, CalendarDays, Users } from "lucide-react";

export default function RecentContests() {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Recent Contests
        </h3>
        <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300">
          View all
        </button>
      </div>

      <div className="space-y-4">
        {recentContests.map((contest) => (
          <div
            key={contest.id}
            className="group flex items-start justify-between rounded-xl border border-gray-100 p-4 transition-all hover:border-indigo-100 hover:bg-indigo-50/50 dark:border-gray-800 dark:hover:border-indigo-500/20 dark:hover:bg-indigo-500/5"
          >
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                    contest.platform === "LeetCode"
                      ? "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-500"
                      : "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400"
                  }`}
                >
                  {contest.platform}
                </span>
                <span className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                  <CalendarDays className="mr-1 h-3 w-3" />
                  {contest.date}
                </span>
              </div>
              <h4 className="font-medium text-gray-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                {contest.name}
              </h4>
              <div className="mt-1 flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                <Users className="h-3.5 w-3.5" />
                <span>{contest.participants} college participants</span>
              </div>
            </div>
            <button className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-50 text-gray-400 transition-colors hover:bg-indigo-600 hover:text-white dark:bg-gray-900 dark:hover:bg-indigo-600">
              <ExternalLink className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
