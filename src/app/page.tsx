import StatCards from "@/components/pages/dashboard/StatCards";
import PerformanceChart from "@/components/pages/dashboard/PerformanceChart";
import LeaderboardTable from "@/components/pages/dashboard/LeaderboardTable";
import RecentContests from "@/components/pages/dashboard/RecentContests";

export default function Home() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          Dashboard Overview
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Monitor competitive programming performance and rankings across your institution.
        </p>
      </div>

      <StatCards />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PerformanceChart />
        </div>
        <div>
          <RecentContests />
        </div>
      </div>

      <LeaderboardTable />
    </div>
  );
}
