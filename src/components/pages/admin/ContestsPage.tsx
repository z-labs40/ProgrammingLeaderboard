"use client";

import { useState, useEffect } from "react";
import RecentContests from "@/components/pages/dashboard/RecentContests";
import { CalendarDays, ExternalLink, Users } from "lucide-react";
import { apiFetch } from "@/lib/api";

export default function ContestsPage() {
  const [upcoming, setUpcoming] = useState<any[]>([]);
  const [recent, setRecent] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchContests = async () => {
      try {
        const data = await apiFetch("/contests");
        setUpcoming(data.filter((c: any) => c.type === "UPCOMING"));
        setRecent(data.filter((c: any) => c.type === "RECENT"));
      } catch (error) {
        console.error("Failed to fetch contests", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchContests();
  }, []);
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          Contests
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Track upcoming and recent competitive programming contests.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentContests recentContests={recent} isLoading={isLoading} />
        
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950 flex flex-col">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Upcoming Contests
            </h3>
          </div>

          <div className="space-y-4">
            {isLoading ? (
              <div className="py-8 text-center text-gray-500">Loading upcoming contests...</div>
            ) : upcoming.length === 0 ? (
              <div className="py-8 text-center text-gray-500">No upcoming contests scheduled.</div>
            ) : (
              upcoming.map((contest) => (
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
                          : contest.platform === "Codeforces"
                          ? "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400"
                          : "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400"
                      }`}
                    >
                      {contest.platform}
                    </span>
                    <span className="flex items-center text-xs text-indigo-600 dark:text-indigo-400 font-medium">
                      <CalendarDays className="mr-1 h-3 w-3" />
                      {contest.date}
                    </span>
                  </div>
                  <h4 className="font-medium text-gray-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                    {contest.name}
                  </h4>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400">
                    <Users className="h-3.5 w-3.5" />
                    <span>{contest.registered} registered</span>
                  </div>
                </div>
                <a href={contest.link || "#"} target="_blank" rel="noopener noreferrer" className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-50 text-gray-400 transition-colors hover:bg-indigo-600 hover:text-white dark:bg-gray-900 dark:hover:bg-indigo-600">
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )))}
          </div>
        </div>
      </div>
    </div>
  );
}
