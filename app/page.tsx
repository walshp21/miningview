import { Suspense } from "react";
import { MetalsTable } from "@/components/metals-table";
import { MarketStatus } from "@/components/market-status";
import { MetalsChart } from "@/components/metals-chart";
import { TrendingUp, BarChart3, Clock } from "lucide-react";

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="mb-8 text-center">
        <h1 className="mb-3 text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
          Base Metals Live Prices
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-gray-600 dark:text-gray-300">
          Real-time market data for industrial metals with automatic updates
          every 30 seconds
        </p>
      </div>

      {/* Market Status */}
      <div className="mb-6">
        <Suspense
          fallback={
            <div className="flex h-16 items-center justify-center rounded-lg bg-white shadow-sm dark:bg-gray-800">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-500 border-t-transparent" />
            </div>
          }
        >
          <MarketStatus />
        </Suspense>
      </div>

      {/* Feature Cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:bg-gray-800">
          <div className="mb-3 flex items-center gap-3">
            <div className="rounded-lg bg-orange-100 p-2 dark:bg-orange-900/30">
              <Clock className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Real-Time Data
            </h3>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Auto-refresh every 30 seconds for the latest market prices
          </p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:bg-gray-800">
          <div className="mb-3 flex items-center gap-3">
            <div className="rounded-lg bg-amber-100 p-2 dark:bg-amber-900/30">
              <TrendingUp className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Price Changes
            </h3>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Track daily highs, lows, and percentage changes at a glance
          </p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:bg-gray-800">
          <div className="mb-3 flex items-center gap-3">
            <div className="rounded-lg bg-orange-100 p-2 dark:bg-orange-900/30">
              <BarChart3 className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Market Analysis
            </h3>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Comprehensive bid/ask spreads and trading volumes
          </p>
        </div>
      </div>

      {/* Main Table */}
      <div className="mb-8">
        <Suspense
          fallback={
            <div className="flex h-96 items-center justify-center rounded-xl bg-white shadow-sm dark:bg-gray-800">
              <div className="text-center">
                <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" />
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Loading market data...
                </p>
              </div>
            </div>
          }
        >
          <MetalsTable />
        </Suspense>
      </div>

      {/* Chart Section */}
      <div className="mb-8">
        <Suspense
          fallback={
            <div className="flex h-80 items-center justify-center rounded-xl bg-white shadow-sm dark:bg-gray-800">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" />
            </div>
          }
        >
          <MetalsChart />
        </Suspense>
      </div>

      {/* Market Information */}
      <div className="rounded-xl bg-gradient-to-r from-orange-50 to-amber-50 p-6 dark:from-gray-800 dark:to-gray-700">
        <h2 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
          About Base Metals Markets
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <h3 className="mb-2 font-semibold text-gray-800 dark:text-gray-200">
              Trading Hours
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Markets operate Monday-Friday, with 24-hour electronic trading on
              major exchanges. Times shown are Eastern Standard Time (EST).
            </p>
          </div>
          <div>
            <h3 className="mb-2 font-semibold text-gray-800 dark:text-gray-200">
              Price Units
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Prices displayed in USD per metric tonne for industrial metals.
              Values update automatically based on London Metal Exchange (LME)
              data.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
