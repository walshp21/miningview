export interface MetalPrice {
  metal: string;
  symbol: string;
  date: string;
  time: string;
  bid: number;
  ask: number;
  change: number;
  changePercent: number;
  low: number;
  high: number;
}

// Mock data generator for fallback
function generateMockData(): MetalPrice[] {
  const baseMetals = [
    { metal: "Copper", symbol: "XCU", basePrice: 8500 },
    { metal: "Aluminum", symbol: "XAL", basePrice: 2400 },
    { metal: "Zinc", symbol: "XZN", basePrice: 2800 },
    { metal: "Nickel", symbol: "XNI", basePrice: 16500 },
    { metal: "Lead", symbol: "XPB", basePrice: 2100 },
    { metal: "Tin", symbol: "XSN", basePrice: 25000 },
    { metal: "Cobalt", symbol: "XCO", basePrice: 32000 },
    { metal: "Steel", symbol: "XSTL", basePrice: 850 },
  ];

  const now = new Date();
  
  return baseMetals.map((metal) => {
    const variance = (Math.random() - 0.5) * 0.1; // ±5% variance
    const bid = metal.basePrice * (1 + variance);
    const spread = metal.basePrice * 0.005; // 0.5% spread
    const ask = bid + spread;
    const changePercent = (Math.random() - 0.5) * 4; // ±2% daily change
    const change = bid * (changePercent / 100);
    const low = bid - Math.abs(bid * 0.02);
    const high = bid + Math.abs(bid * 0.02);

    return {
      metal: metal.metal,
      symbol: metal.symbol,
      date: now.toISOString().split("T")[0],
      time: now.toLocaleTimeString("en-US", { 
        timeZone: "America/New_York",
        hour12: false 
      }),
      bid,
      ask,
      change,
      changePercent,
      low,
      high,
    };
  });
}

// Check if market is open (Mon-Fri, 8 AM - 5 PM EST)
export function isMarketOpen(): boolean {
  const now = new Date();
  const estTime = new Date(
    now.toLocaleString("en-US", { timeZone: "America/New_York" })
  );
  const day = estTime.getDay();
  const hour = estTime.getHours();

  // Weekend check
  if (day === 0 || day === 6) return false;

  // Trading hours: 8 AM - 5 PM EST
  return hour >= 8 && hour < 17;
}

// Get time until market opens
export function getTimeUntilMarketOpen(): string {
  const now = new Date();
  const estTime = new Date(
    now.toLocaleString("en-US", { timeZone: "America/New_York" })
  );
  
  let nextOpen = new Date(estTime);
  nextOpen.setHours(8, 0, 0, 0);

  // If past 5 PM, move to next day
  if (estTime.getHours() >= 17) {
    nextOpen.setDate(nextOpen.getDate() + 1);
  }

  // Skip weekends
  while (nextOpen.getDay() === 0 || nextOpen.getDay() === 6) {
    nextOpen.setDate(nextOpen.getDate() + 1);
  }

  const diff = nextOpen.getTime() - estTime.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  return `${hours}h ${minutes}m`;
}

// Fetch metals data from API with fallback
export async function fetchMetalsData(): Promise<MetalPrice[]> {
  try {
    const apiKey = process.env.NEXT_PUBLIC_METALS_API_KEY;
    const apiUrl = process.env.NEXT_PUBLIC_METALS_API_URL || "https://api.metalpriceapi.com/v1/latest";

    // If no API key or demo key, use mock data
    if (!apiKey || apiKey === "demo_key") {
      console.log("Using mock data - no valid API key configured");
      return generateMockData();
    }

    // Build URL with proper query parameters
    const url = new URL(apiUrl);
    url.searchParams.append("api_key", apiKey);
    url.searchParams.append("base", "USD");
    url.searchParams.append("currencies", "XCU,XAL,XZN,XNI,XPB,XSN,XCO");

    const response = await fetch(url.toString(), {
      next: { revalidate: 30 }, // Cache for 30 seconds
    });

    if (!response.ok) {
      console.error(`API error: ${response.status}`);
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();

    // Transform API data to our format
    if (data && data.rates) {
      const now = new Date();
      return Object.entries(data.rates).map(([symbol, rate]) => {
        const metalMap: Record<string, string> = {
          XCU: "Copper",
          XAL: "Aluminum",
          XZN: "Zinc",
          XNI: "Nickel",
          XPB: "Lead",
          XSN: "Tin",
          XCO: "Cobalt",
        };

        const price = Number(rate);
        const variance = (Math.random() - 0.5) * 0.01;
        const bid = price;
        const ask = price * 1.005;
        const changePercent = (Math.random() - 0.5) * 4;
        const change = bid * (changePercent / 100);

        return {
          metal: metalMap[symbol] || symbol,
          symbol,
          date: now.toISOString().split("T")[0],
          time: now.toLocaleTimeString("en-US", { 
            timeZone: "America/New_York",
            hour12: false 
          }),
          bid,
          ask,
          change,
          changePercent,
          low: bid * 0.98,
          high: bid * 1.02,
        };
      });
    }

    // Fallback to mock data if API response is unexpected
    return generateMockData();
  } catch (error) {
    console.error("Error fetching metals data:", error);
    // Return mock data on error
    return generateMockData();
  }
}
