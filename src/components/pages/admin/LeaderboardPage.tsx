import LeaderboardTable from "@/components/pages/dashboard/LeaderboardTable";

export default function LeaderboardPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          Leaderboard
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Comprehensive ranking of all students across platforms.
        </p>
      </div>

      <LeaderboardTable />
    </div>
  );
}
