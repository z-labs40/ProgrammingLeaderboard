import PerformanceChart from "@/components/pages/dashboard/PerformanceChart";
import StatCards from "@/components/pages/dashboard/StatCards";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          Analytics
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Detailed metrics and performance trends over time.
        </p>
      </div>

      <StatCards />
      <PerformanceChart />
    </div>
  );
}
