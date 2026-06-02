"use client";

import { useState } from "react";
import { ExternalLink, CalendarDays, Users, FilterX } from "lucide-react";

interface RecentContestsProps {
  recentContests?: any[];
  isLoading?: boolean;
}

export default function RecentContests({ recentContests = [], isLoading = false }: RecentContestsProps) {
  const [filter, setFilter] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const filteredContests = recentContests.filter((c) => (filter ? c.platform === filter : true));
  const displayContests = showAll ? filteredContests : filteredContests.slice(0, 3);
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Recent Contests
          </h3>
          {filter && (
            <button
              onClick={() => setFilter(null)}
              className="flex items-center gap-1 rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
            >
              <FilterX className="h-3 w-3" />
              Clear Filter
            </button>
          )}
        </div>
        <button 
          onClick={() => setShowAll(!showAll)}
          className="text-sm font-medium text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors"
        >
          {showAll ? "Show less" : "View all"}
        </button>
      </div>

      <div className="space-y-4">
        {isLoading ? (
          <div className="py-8 text-center text-gray-500">Loading recent contests...</div>
        ) : (
          displayContests.map((contest) => (
          <div
            key={contest.id}
            className="group flex items-start justify-between rounded-xl border border-gray-100 p-4 transition-all hover:border-indigo-100 hover:bg-indigo-50/50 dark:border-gray-800 dark:hover:border-indigo-500/20 dark:hover:bg-indigo-500/5"
          >
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setFilter(contest.platform)}
                  className={`rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider transition-opacity hover:opacity-80 ${
                    contest.platform === "LeetCode"
                      ? "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-500"
                      : contest.platform === "Codeforces"
                      ? "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400"
                      : "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400"
                  }`}
                >
                  {contest.platform}
                </button>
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
            <a href={contest.link || "#"} target="_blank" rel="noopener noreferrer" className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-50 text-gray-400 transition-colors hover:bg-indigo-600 hover:text-white dark:bg-gray-900 dark:hover:bg-indigo-600">
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        )))}
      </div>
      
      {!isLoading && displayContests.length === 0 && (
        <div className="flex flex-col items-center justify-center py-8 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">No contests found for this platform.</p>
        </div>
      )}
    </div>
  );
}
