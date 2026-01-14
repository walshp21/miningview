"use client";

import { useEffect, useState } from "react";
import { formatTime, formatDate } from "@/lib/utils";

export function Footer() {
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="border-t border-orange-200/50 bg-white/50 dark:border-gray-700 dark:bg-gray-900/50">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* About */}
          <div>
            <h3 className="mb-3 font-semibold text-gray-900 dark:text-white">
              About
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Real-time base metals price tracking with live market data.
              Information updated every 30 seconds from major commodity
              exchanges.
            </p>
          </div>

          {/* Current Time */}
          <div>
            <h3 className="mb-3 font-semibold text-gray-900 dark:text-white">
              Current Time (EST)
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {formatDate(currentTime)}
            </p>
            <p className="text-lg font-mono font-semibold text-orange-600 dark:text-orange-400">
              {formatTime(currentTime)}
            </p>
          </div>

          {/* Disclaimer */}
          <div>
            <h3 className="mb-3 font-semibold text-gray-900 dark:text-white">
              Disclaimer
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-500">
              Prices are for informational purposes only and may not reflect
              real-time market conditions. Not investment advice. Please consult
              with financial professionals before making trading decisions.
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 border-t border-orange-200/50 pt-6 text-center dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            © {new Date().getFullYear()} Base Metals Tracker. All rights
            reserved.
          </p>
          <p className="mt-2 text-xs text-gray-500 dark:text-gray-500">
            Data provided by London Metal Exchange (LME) and other commodity
            markets
          </p>
        </div>
      </div>
    </footer>
  );
}
