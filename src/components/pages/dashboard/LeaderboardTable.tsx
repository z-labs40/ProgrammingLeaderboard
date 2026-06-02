"use client";

import { useState } from "react";
import { mockStudents } from "@/lib/mockData";
import { Search, Filter, MoreHorizontal, Trophy, Code2, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

export default function LeaderboardTable() {
  const [departmentFilter, setDepartmentFilter] = useState("All");

  const departments = ["All", ...Array.from(new Set(mockStudents.map(s => s.department)))];

  const filteredStudents = mockStudents.filter(s => 
    departmentFilter === "All" ? true : s.department === departmentFilter
  );

  const handleExportCSV = () => {
    const headers = ["Rank", "Name", "Department", "Total Solved", "Rating"];
    const csvContent = [
      headers.join(","),
      ...filteredStudents.map(s => `${s.collegeRank},"${s.name}","${s.department}",${s.totalSolved},${s.rating}`)
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "leaderboard_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-950">
      <div className="flex flex-col gap-4 border-b border-gray-100 p-6 dark:border-gray-800 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            Top Performers
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Current ranking based on combined platform scores
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500 dark:text-gray-400" />
            <input
              type="text"
              placeholder="Search students..."
              className="w-full rounded-lg border border-gray-200 bg-gray-50 py-1.5 pl-9 pr-4 text-sm outline-none transition-colors focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-gray-800 dark:bg-gray-900 sm:w-48"
            />
          </div>
          
          <div className="relative">
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="appearance-none rounded-lg border border-gray-200 bg-white py-1.5 pl-3 pr-8 text-sm font-medium text-gray-700 outline-none transition-colors hover:bg-gray-50 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-300 dark:hover:bg-gray-900"
            >
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept === "All" ? "All Departments" : dept}</option>
              ))}
            </select>
            <Filter className="absolute right-2.5 top-2.5 h-3.5 w-3.5 text-gray-400 pointer-events-none" />
          </div>

          <button 
            onClick={handleExportCSV}
            className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-300 dark:hover:bg-gray-900"
          >
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-500 dark:text-gray-400">
          <thead className="bg-gray-50/50 text-xs uppercase text-gray-700 dark:bg-gray-900/50 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-4 font-medium">Rank</th>
              <th scope="col" className="px-6 py-4 font-medium">Student</th>
              <th scope="col" className="px-6 py-4 font-medium">Department</th>
              <th scope="col" className="px-6 py-4 font-medium">Platform Stats</th>
              <th scope="col" className="px-6 py-4 font-medium text-center">Total Solved</th>
              <th scope="col" className="px-6 py-4 font-medium text-right">Rating</th>
              <th scope="col" className="px-6 py-4 font-medium"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {filteredStudents.map((student, index) => (
              <tr
                key={student.id}
                className="transition-colors hover:bg-gray-50/50 dark:hover:bg-gray-900/50"
              >
                <td className="px-6 py-4">
                  <div
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-lg font-bold",
                      index === 0
                        ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/20 dark:text-yellow-500"
                        : index === 1
                        ? "bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                        : index === 2
                        ? "bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-500"
                        : "text-gray-500"
                    )}
                  >
                    #{student.collegeRank}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Image
                      className="h-10 w-10 rounded-full object-cover shadow-sm"
                      src={student.avatar}
                      alt={student.name}
                      width={40}
                      height={40}
                    />
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">
                        {student.name}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        Global: #{student.globalRank}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">{student.department}</td>
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-1.5 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1 text-amber-600 dark:text-amber-500">
                        <Code2 className="h-3.5 w-3.5" />
                        LeetCode: {student.platformStats.leetcode.solved}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-1 text-blue-600 dark:text-blue-500">
                        <Trophy className="h-3.5 w-3.5" />
                        Codeforces: {student.platformStats.codeforces.rating}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {student.totalSolved}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-1 text-sm font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400">
                    {student.rating}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-800 dark:hover:text-gray-300">
                    <MoreHorizontal className="h-5 w-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
