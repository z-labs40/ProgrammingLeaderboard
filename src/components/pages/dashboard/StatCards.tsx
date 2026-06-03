"use client";

import { useState, useEffect } from "react";
import { Users, Code2, Trophy, Star, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { apiFetch } from "@/lib/api";

const defaultStats = [
  {
    name: "Total Coders",
    value: "1,245",
    change: "+12.5%",
    changeType: "positive",
    icon: Users,
    color: "from-blue-500 to-indigo-500",
  },
  {
    name: "Problems Solved",
    value: "142,384",
    change: "+24.1%",
    changeType: "positive",
    icon: Code2,
    color: "from-emerald-400 to-teal-500",
  },
  {
    name: "Active Contests",
    value: "12",
    change: "-2.4%",
    changeType: "negative",
    icon: Trophy,
    color: "from-orange-400 to-red-500",
  },
  {
    name: "Avg Platform Rating",
    value: "1,642",
    change: "+4.3%",
    changeType: "positive",
    icon: Star,
    color: "from-purple-500 to-pink-500",
  },
];

export default function StatCards() {
  const [stats, setStats] = useState<any[]>(defaultStats);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await apiFetch("/analytics/summary");
        setStats([
          {
            name: "Total Coders",
            value: response.totalCoders.toLocaleString(),
            change: "+12.5%",
            changeType: "positive",
            icon: Users,
            color: "from-blue-500 to-indigo-500",
          },
          {
            name: "Problems Solved",
            value: response.problemsSolved.toLocaleString(),
            change: "+24.1%",
            changeType: "positive",
            icon: Code2,
            color: "from-emerald-400 to-teal-500",
          },
          {
            name: "Active Contests",
            value: response.activeContests.toLocaleString(),
            change: "-2.4%",
            changeType: "negative",
            icon: Trophy,
            color: "from-orange-400 to-red-500",
          },
          {
            name: "Avg Platform Rating",
            value: response.avgRating.toLocaleString(),
            change: "+4.3%",
            changeType: "positive",
            icon: Star,
            color: "from-purple-500 to-pink-500",
          },
        ]);
      } catch (error) {
        console.warn("Failed to fetch summary stats, using mock data", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.name}
          className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-gray-800 dark:bg-gray-950"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                {stat.name}
              </p>
              <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                {stat.value}
              </p>
            </div>
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-lg`}
            >
              <stat.icon className="h-6 w-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1.5">
            {stat.changeType === "positive" ? (
              <ArrowUpRight className="h-4 w-4 text-emerald-500" />
            ) : (
              <ArrowDownRight className="h-4 w-4 text-red-500" />
            )}
            <span
              className={`text-sm font-medium ${
                stat.changeType === "positive"
                  ? "text-emerald-500"
                  : "text-red-500"
              }`}
            >
              {stat.change}
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              vs last month
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
