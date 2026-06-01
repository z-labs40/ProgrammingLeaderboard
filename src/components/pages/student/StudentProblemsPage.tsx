"use client";

import { Search, Filter, Play, CheckCircle2, Circle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useStudent } from "@/hooks/useStudent";
import { useState } from "react";

export default function StudentProblemsPage() {
  const { problems, solveProblem } = useStudent();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [highlightedProblemId, setHighlightedProblemId] = useState<number | null>(null);

  const handlePickOne = () => {
    const unsolvedProblems = problems.filter(p => p.status !== "Solved");
    if (unsolvedProblems.length === 0) return;
    const randomProblem = unsolvedProblems[Math.floor(Math.random() * unsolvedProblems.length)];
    setHighlightedProblemId(randomProblem.id);
    setTimeout(() => setHighlightedProblemId(null), 3000);
  };

  const filteredProblems = activeFilter 
    ? problems.filter(p => p.difficulty === activeFilter || p.status === activeFilter)
    : problems;

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Problem Set
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg">
            Practice algorithms, improve your skills, and prepare for interviews.
          </p>
        </div>
        <div className="flex gap-3 relative">
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={`flex items-center gap-2 px-4 py-2 border rounded-lg transition-colors shadow-sm font-medium ${
              activeFilter 
                ? "bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-900/30 dark:border-indigo-800 dark:text-indigo-400"
                : "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
            }`}
          >
            <Filter className="h-4 w-4" />
            {activeFilter || "Filters"}
          </button>
          
          <AnimatePresence>
            {isFilterOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full mt-2 left-0 w-48 rounded-xl border border-gray-200 bg-white shadow-lg dark:border-gray-800 dark:bg-gray-950 z-10 p-1"
              >
                <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">Difficulty</div>
                {["Easy", "Medium", "Hard"].map(f => (
                  <button key={f} onClick={() => { setActiveFilter(f); setIsFilterOpen(false); }} className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 rounded-lg">
                    {f}
                  </button>
                ))}
                <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider mt-1">Status</div>
                {["Solved", "Todo"].map(f => (
                  <button key={f} onClick={() => { setActiveFilter(f); setIsFilterOpen(false); }} className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 rounded-lg">
                    {f}
                  </button>
                ))}
                {activeFilter && (
                  <>
                    <div className="my-1 h-px bg-gray-200 dark:bg-gray-800" />
                    <button onClick={() => { setActiveFilter(null); setIsFilterOpen(false); }} className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/50 rounded-lg">
                      Clear Filter
                    </button>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <button 
            onClick={handlePickOne}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors shadow-sm"
          >
            <Play className="h-4 w-4" />
            Pick One
          </button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-950 overflow-hidden"
      >
        <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between bg-gray-50/50 dark:bg-gray-900/20">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search questions..."
              className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-10 pr-4 text-sm outline-none transition-colors focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-500 dark:text-gray-400">
            <thead className="bg-gray-50 text-xs uppercase text-gray-700 dark:bg-gray-900 dark:text-gray-400">
              <tr>
                <th className="px-6 py-4 font-medium w-16">Status</th>
                <th className="px-6 py-4 font-medium">Title</th>
                <th className="px-6 py-4 font-medium">Acceptance</th>
                <th className="px-6 py-4 font-medium">Difficulty</th>
                <th className="px-6 py-4 font-medium">Category</th>
                <th className="px-6 py-4 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {filteredProblems.map((problem) => (
                <tr 
                  key={problem.id} 
                  className={`group cursor-pointer transition-all duration-500 ${
                    highlightedProblemId === problem.id 
                      ? "bg-indigo-50 dark:bg-indigo-900/30 ring-2 ring-inset ring-indigo-500" 
                      : "hover:bg-gray-50 dark:hover:bg-gray-900/50"
                  }`}
                >
                  <td className="px-6 py-4">
                    {problem.status === "Solved" && <CheckCircle2 className="h-5 w-5 text-green-500" />}
                    {problem.status === "Attempted" && <Circle className="h-5 w-5 text-yellow-500" fill="currentColor" fillOpacity={0.2} />}
                    {problem.status === "Todo" && <Circle className="h-5 w-5 text-gray-300 dark:text-gray-700" />}
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {problem.id}. {problem.title}
                    </span>
                    <span className="ml-2 text-xs text-indigo-500 font-semibold">(+{problem.points} pts)</span>
                  </td>
                  <td className="px-6 py-4">{problem.acceptance}</td>
                  <td className="px-6 py-4">
                    <span className={`font-medium ${
                      problem.difficulty === "Easy" ? "text-green-600 dark:text-green-400" :
                      problem.difficulty === "Medium" ? "text-yellow-600 dark:text-yellow-400" :
                      "text-red-600 dark:text-red-400"
                    }`}>
                      {problem.difficulty}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-800 dark:bg-gray-800 dark:text-gray-300">
                      {problem.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    {problem.status !== "Solved" && (
                      <button 
                        onClick={() => solveProblem(problem.id)}
                        className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium rounded-md transition-colors"
                      >
                        Solve
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
