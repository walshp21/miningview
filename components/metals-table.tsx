"use client";

import { useEffect, useState } from "react";
import useSWR from "swr";
import {
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  RefreshCw,
  Search,
  Filter,
} from "lucide-react";
import { fetchMetalsData, type MetalPrice } from "@/lib/api";
import { formatCurrency, formatPercentage, cn } from "@/lib/utils";

type SortField = keyof MetalPrice;
type SortDirection = "asc" | "desc";

const fetcher = () => fetchMetalsData();

export function MetalsTable() {
  const refreshInterval =
    (Number(process.env.NEXT_PUBLIC_REFRESH_INTERVAL) || 30) * 1000;

  const { data, error, isLoading, mutate } = useSWR<MetalPrice[]>(
    "metals-data",
    fetcher,
    {
      refreshInterval,
      revalidateOnFocus: true,
      revalidateOnReconnect: true,
    }
  );

  const [sortField, setSortField] = useState<SortField>("metal");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterPositive, setFilterPositive] = useState<boolean | null>(null);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  useEffect(() => {
    if (data) {
      setLastUpdate(new Date());
    }
  }, [data]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const filteredAndSortedData = data
    ?.filter((metal) =>
      metal.metal.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((metal) => {
      if (filterPositive === null) return true;
      return filterPositive ? metal.change >= 0 : metal.change < 0;
    })
    .sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortDirection === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      if (typeof aValue === "number" && typeof bValue === "number") {
        return sortDirection === "asc" ? aValue - bValue : bValue - aValue;
      }

      return 0;
    });

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <ArrowUpDown className="h-4 w-4 opacity-30" />;
    }
    return sortDirection === "asc" ? (
      <ArrowUp className="h-4 w-4" />
    ) : (
      <ArrowDown className="h-4 w-4" />
    );
  };

  if (error) {
    return (
      <div className="rounded-xl bg-white p-8 text-center shadow-sm dark:bg-gray-800">
        <p className="text-red-600 dark:text-red-400">
          Error loading data. Please try again later.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-white shadow-sm dark:bg-gray-800">
      {/* Header Controls */}
      <div className="border-b border-gray-200 p-4 dark:border-gray-700">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Live Prices
            </h2>
            <button
              onClick={() => mutate()}
              className="rounded-lg p-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-700"
              aria-label="Refresh data"
            >
              <RefreshCw
                className={cn(
                  "h-4 w-4 text-gray-600 dark:text-gray-400",
                  isLoading && "animate-spin"
                )}
              />
            </button>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search metals..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-10 pr-4 text-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white sm:w-48"
              />
            </div>

            {/* Filter */}
            <div className="flex gap-2">
              <button
                onClick={() =>
                  setFilterPositive(filterPositive === true ? null : true)
                }
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  filterPositive === true
                    ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-gray-600"
                )}
              >
                Positive
              </button>
              <button
                onClick={() =>
                  setFilterPositive(filterPositive === false ? null : false)
                }
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  filterPositive === false
                    ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-gray-600"
                )}
              >
                Negative
              </button>
            </div>
          </div>
        </div>

        <p className="mt-2 text-xs text-gray-500 dark:text-gray-500">
          Last updated: {lastUpdate.toLocaleTimeString("en-US")} • Auto-refresh
          every {refreshInterval / 1000}s
        </p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-900">
              <th
                onClick={() => handleSort("metal")}
                className="cursor-pointer px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white"
              >
                <div className="flex items-center gap-2">
                  Metal <SortIcon field="metal" />
                </div>
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                Date
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900 dark:text-white">
                Time (EST)
              </th>
              <th
                onClick={() => handleSort("bid")}
                className="cursor-pointer px-4 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white"
              >
                <div className="flex items-center justify-end gap-2">
                  Bid <SortIcon field="bid" />
                </div>
              </th>
              <th
                onClick={() => handleSort("ask")}
                className="cursor-pointer px-4 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white"
              >
                <div className="flex items-center justify-end gap-2">
                  Ask <SortIcon field="ask" />
                </div>
              </th>
              <th
                onClick={() => handleSort("change")}
                className="cursor-pointer px-4 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white"
              >
                <div className="flex items-center justify-end gap-2">
                  Change <SortIcon field="change" />
                </div>
              </th>
              <th
                onClick={() => handleSort("low")}
                className="cursor-pointer px-4 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white"
              >
                <div className="flex items-center justify-end gap-2">
                  Low <SortIcon field="low" />
                </div>
              </th>
              <th
                onClick={() => handleSort("high")}
                className="cursor-pointer px-4 py-3 text-right text-sm font-semibold text-gray-900 dark:text-white"
              >
                <div className="flex items-center justify-end gap-2">
                  High <SortIcon field="high" />
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {isLoading && !data ? (
              <tr>
                <td colSpan={8} className="py-12 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-orange-500 border-t-transparent" />
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Loading market data...
                    </p>
                  </div>
                </td>
              </tr>
            ) : filteredAndSortedData && filteredAndSortedData.length > 0 ? (
              filteredAndSortedData.map((metal) => (
                <tr
                  key={metal.symbol}
                  className="border-b border-gray-100 transition-colors hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700/50"
                >
                  <td className="px-4 py-4">
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">
                        {metal.metal}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-500">
                        {metal.symbol}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600 dark:text-gray-400">
                    {metal.date}
                  </td>
                  <td className="px-4 py-4 font-mono text-sm text-gray-600 dark:text-gray-400">
                    {metal.time}
                  </td>
                  <td className="px-4 py-4 text-right font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(metal.bid)}
                  </td>
                  <td className="px-4 py-4 text-right font-semibold text-gray-900 dark:text-white">
                    {formatCurrency(metal.ask)}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <div
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-2 py-1 text-sm font-semibold",
                        metal.change >= 0
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                          : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                      )}
                    >
                      {metal.change >= 0 ? (
                        <ArrowUp className="h-3 w-3" />
                      ) : (
                        <ArrowDown className="h-3 w-3" />
                      )}
                      {formatPercentage(metal.changePercent)}
                    </div>
                  </td>
                  <td className="px-4 py-4 text-right text-sm text-gray-600 dark:text-gray-400">
                    {formatCurrency(metal.low)}
                  </td>
                  <td className="px-4 py-4 text-right text-sm text-gray-600 dark:text-gray-400">
                    {formatCurrency(metal.high)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="py-12 text-center">
                  <p className="text-gray-500 dark:text-gray-400">
                    No metals found matching your criteria
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
