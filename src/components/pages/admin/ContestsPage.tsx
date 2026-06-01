import RecentContests from "@/components/pages/dashboard/RecentContests";

export default function ContestsPage() {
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
        <RecentContests />
        
        {/* Placeholder for upcoming contests */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950 flex flex-col items-center justify-center min-h-[300px]">
          <div className="rounded-full bg-indigo-50 p-4 dark:bg-indigo-500/10 mb-4">
            <svg className="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Upcoming Contests</h3>
          <p className="text-gray-500 dark:text-gray-400 text-center max-w-xs">
            Calendar integration coming soon. Stay tuned for future contest schedules!
          </p>
        </div>
      </div>
    </div>
  );
}
