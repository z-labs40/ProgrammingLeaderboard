"use client";

import { Trophy, Star, Target, Code2, TrendingUp, Award, User, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { useStudent } from "@/hooks/useStudent";
import { useState } from "react";

export default function StudentDashboard() {
  const { profile, timeline, loading } = useStudent();
  const [isRegistered, setIsRegistered] = useState(false);

  if (loading || !profile) {
    return <div className="p-12 text-center text-gray-500">Loading your dashboard...</div>;
  }
  const stats = [
    { name: "Global Rank", value: `#${profile?.rank || "N/A"}`, icon: Trophy, color: "text-yellow-500", bg: "bg-yellow-500/10" },
    { name: "Problems Solved", value: (profile?.solvedCount || 0).toString(), icon: Code2, color: "text-blue-500", bg: "bg-blue-500/10" },
    { name: "Current Streak", value: "14 Days", icon: TrendingUp, color: "text-green-500", bg: "bg-green-500/10" },
    { name: "Contest Rating", value: (profile?.rating || 0).toString(), icon: Star, color: "text-indigo-500", bg: "bg-indigo-500/10" },
  ];

  const icons = {
    Trophy: Trophy,
    Code2: Code2,
    Star: Star,
    Target: Target,
    User: User,
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
          Welcome back, Student!
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg">
          Here is your competitive programming progress overview. Keep up the great work!
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-4">
              <div className={`rounded-xl p-3 ${stat.bg}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  {stat.name}
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent Achievements */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950"
        >
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Award className="h-6 w-6 text-indigo-500" />
            Recent Achievements
          </h2>
          <div className="space-y-4">
            {timeline.slice(0, 3).map((event) => {
              const Icon = icons[event.iconName as keyof typeof icons] || Target;
              return (
                <div key={event.id} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 bg-gray-50 dark:border-gray-800/50 dark:bg-gray-900/50">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                      <Icon className={`h-5 w-5 ${event.color}`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{event.title}</h3>
                      <p className="text-sm text-gray-500">{event.date}</p>
                    </div>
                  </div>
                  {event.iconName === 'Target' && <span className="text-indigo-600 dark:text-indigo-400 font-medium">+Pts</span>}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Upcoming Contests */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950"
        >
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
            <Code2 className="h-6 w-6 text-purple-500" />
            Upcoming Contests
          </h2>
          <div className="space-y-4">
            <div className="p-4 rounded-xl border border-purple-100 bg-purple-50 dark:border-purple-900/30 dark:bg-purple-900/10">
              <h3 className="font-semibold text-purple-900 dark:text-purple-100">Weekly Contest 385</h3>
              <p className="text-sm text-purple-700 dark:text-purple-300 mt-1">Starts in 2 days</p>
              <button 
                onClick={() => setIsRegistered(true)}
                disabled={isRegistered}
                className={`mt-3 w-full py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                  isRegistered 
                    ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 cursor-default" 
                    : "bg-purple-600 hover:bg-purple-700 text-white"
                }`}
              >
                {isRegistered ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Registered
                  </>
                ) : (
                  "Register Now"
                )}
              </button>
            </div>
            <div className="p-4 rounded-xl border border-gray-100 bg-gray-50 dark:border-gray-800/50 dark:bg-gray-900/50">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Biweekly Contest 124</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Starts in 6 days</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
