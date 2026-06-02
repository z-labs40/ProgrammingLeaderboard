"use client";

import { Trophy, Medal, Award, Crown } from "lucide-react";
import { motion } from "framer-motion";
import { useStudent } from "@/hooks/useStudent";

export default function StudentLeaderboardPage() {
  const { leaderboard, loading } = useStudent();

  if (loading) {
    return <div className="p-12 text-center text-gray-500">Loading leaderboard...</div>;
  }
  const topStudents = [
    { rank: 1, name: "Alice Johnson", score: 2840, solved: 412, college: "MIT", icon: Crown, color: "text-yellow-500", bg: "bg-yellow-100 dark:bg-yellow-500/10" },
    { rank: 2, name: "Bob Smith", score: 2750, solved: 398, college: "Stanford", icon: Medal, color: "text-gray-400", bg: "bg-gray-100 dark:bg-gray-500/10" },
    { rank: 3, name: "Charlie Davis", score: 2690, solved: 385, college: "Harvard", icon: Medal, color: "text-amber-700", bg: "bg-amber-100 dark:bg-amber-700/10" },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
          Global Leaderboard
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg">
          See where you stand among the top competitive programmers worldwide.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {topStudents.map((student, index) => (
          <motion.div
            key={student.rank}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`relative rounded-2xl border ${student.rank === 1 ? 'border-yellow-200 dark:border-yellow-900/50 shadow-yellow-500/10' : 'border-gray-200 dark:border-gray-800'} bg-white dark:bg-gray-950 p-6 shadow-sm overflow-hidden`}
          >
            {student.rank === 1 && (
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-yellow-600" />
            )}
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${student.bg}`}>
                <student.icon className={`h-8 w-8 ${student.color}`} />
              </div>
              <span className="text-3xl font-bold text-gray-200 dark:text-gray-800">#{student.rank}</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{student.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{student.college}</p>
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 flex justify-between">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Score</p>
                <p className="font-semibold text-gray-900 dark:text-white">{student.score}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 uppercase tracking-wider">Solved</p>
                <p className="font-semibold text-gray-900 dark:text-white">{student.solved}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-950 overflow-hidden"
      >
        <div className="p-6 border-b border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/20">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Trophy className="h-5 w-5 text-indigo-500" />
            Your Ranking
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-500 dark:text-gray-400">
            <thead className="bg-gray-50 text-xs uppercase text-gray-700 dark:bg-gray-900 dark:text-gray-400">
              <tr>
                <th className="px-6 py-4 font-medium">Rank</th>
                <th className="px-6 py-4 font-medium">Student</th>
                <th className="px-6 py-4 font-medium text-right">Score</th>
                <th className="px-6 py-4 font-medium text-right">Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {leaderboard.map((peer, index) => (
                <tr 
                  key={peer.id} 
                  className={peer.isCurrent ? "bg-indigo-50/50 dark:bg-indigo-500/10" : "hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors"}
                >
                  <td className="px-6 py-4">
                    <span className={`font-semibold ${peer.isCurrent ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-900 dark:text-gray-300'}`}>
                      #{140 + index}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className={`font-medium ${peer.isCurrent ? 'text-indigo-700 dark:text-indigo-300' : 'text-gray-900 dark:text-white'}`}>
                        {peer.name} {peer.isCurrent && "(You)"}
                      </span>
                      <span className="text-xs text-gray-500">{peer.college}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right font-medium text-gray-900 dark:text-white">{peer.score}</td>
                  <td className="px-6 py-4 text-right text-gray-600 dark:text-gray-400">{peer.rating}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
