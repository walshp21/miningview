"use client";

import { useEffect, useState } from "react";
import { Clock, TrendingUp } from "lucide-react";
import { isMarketOpen, getTimeUntilMarketOpen } from "@/lib/api";
import { cn } from "@/lib/utils";

export function MarketStatus() {
  const [marketOpen, setMarketOpen] = useState(isMarketOpen());
  const [countdown, setCountdown] = useState(getTimeUntilMarketOpen());

  useEffect(() => {
    const interval = setInterval(() => {
      setMarketOpen(isMarketOpen());
      if (!isMarketOpen()) {
        setCountdown(getTimeUntilMarketOpen());
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-800">
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "rounded-full p-3",
              marketOpen
                ? "bg-green-100 dark:bg-green-900/30"
                : "bg-gray-100 dark:bg-gray-700"
            )}
          >
            {marketOpen ? (
              <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
            ) : (
              <Clock className="h-6 w-6 text-gray-600 dark:text-gray-400" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Market Status
              </h2>
              <span
                className={cn(
                  "inline-flex h-3 w-3 rounded-full",
                  marketOpen ? "animate-pulse bg-green-500" : "bg-gray-400"
                )}
              />
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {marketOpen ? (
                <span className="text-green-600 dark:text-green-400">
                  Market is currently open
                </span>
              ) : (
                <span>Market is closed</span>
              )}
            </p>
          </div>
        </div>

        {!marketOpen && (
          <div className="rounded-lg bg-gradient-to-r from-orange-50 to-amber-50 px-4 py-2 dark:from-gray-700 dark:to-gray-600">
            <p className="text-xs font-medium text-gray-600 dark:text-gray-300">
              Opens in
            </p>
            <p className="font-mono text-lg font-bold text-orange-600 dark:text-orange-400">
              {countdown}
            </p>
          </div>
        )}

        <div className="text-center sm:text-right">
          <p className="text-xs text-gray-500 dark:text-gray-500">
            Trading Hours
          </p>
          <p className="font-semibold text-gray-900 dark:text-white">
            8:00 AM - 5:00 PM EST
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-500">
            Monday - Friday
          </p>
        </div>
      </div>
    </div>
  );
}
