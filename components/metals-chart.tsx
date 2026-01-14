"use client";

import { useEffect, useState } from "react";
import useSWR from "swr";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { fetchMetalsData, type MetalPrice } from "@/lib/api";
import { formatCurrency } from "@/lib/utils";

const fetcher = () => fetchMetalsData();

export function MetalsChart() {
  const { data } = useSWR<MetalPrice[]>("metals-data", fetcher, {
    refreshInterval: 30000,
  });

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !data) {
    return (
      <div className="flex h-80 items-center justify-center rounded-xl bg-white shadow-sm dark:bg-gray-800">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-orange-500 border-t-transparent" />
      </div>
    );
  }

  const chartData = data.map((metal) => ({
    name: metal.metal,
    bid: metal.bid,
    ask: metal.ask,
  }));

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-800">
      <div className="mb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Price Comparison
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Current bid and ask prices across all base metals
        </p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="name"
              stroke="#6b7280"
              style={{ fontSize: "12px" }}
            />
            <YAxis
              stroke="#6b7280"
              style={{ fontSize: "12px" }}
              tickFormatter={(value) => `$${value.toLocaleString()}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
              }}
              formatter={(value: number) => [formatCurrency(value), ""]}
            />
            <Legend />
            <Bar dataKey="bid" fill="#f97316" name="Bid Price" radius={[8, 8, 0, 0]} />
            <Bar dataKey="ask" fill="#fb923c" name="Ask Price" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
