"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from "recharts";
import type { HourlyForecast } from "@/core/entities/Weather";

interface HourlyChartProps {
  data: HourlyForecast[];
  isNight: boolean;
}

export default function HourlyChart({ data, isNight }: HourlyChartProps) {
  const now = new Date();
  const currentHour = `${String(now.getHours()).padStart(2, "0")}:00`;

  const chartData = data.map((h) => ({
    hour: h.hour,
    Temperature: Math.round(h.temperature * 10) / 10,
  }));

  const cardBg = isNight ? "bg-gray-800/90" : "bg-white/90";
  const textColor = isNight ? "text-gray-100" : "text-gray-800";
  const gridStroke = isNight ? "#4b5563" : "#e5e7eb";
  const axisTickFill = isNight ? "#d1d5db" : "#666";

  return (
    <div className={`rounded-xl ${cardBg} p-6 shadow-lg backdrop-blur-sm`}>
      <h2 className={`mb-4 text-xl font-semibold ${textColor}`}>
        Today&apos;s Hourly Forecast
      </h2>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
            <XAxis
              dataKey="hour"
              interval={2}
              fontSize={12}
              tick={{ fill: axisTickFill }}
            />
            <YAxis unit="°C" tick={{ fill: axisTickFill }} />
            <Tooltip
              contentStyle={
                isNight
                  ? { backgroundColor: "#1f2937", border: "1px solid #374151", color: "#f3f4f6" }
                  : undefined
              }
            />
            <ReferenceLine
              x={currentHour}
              stroke="#6366f1"
              strokeDasharray="4 4"
              strokeWidth={2}
              label={{ value: "Now", position: "top", fill: "#6366f1", fontSize: 12 }}
            />
            <Area
              type="monotone"
              dataKey="Temperature"
              stroke="#f97316"
              strokeWidth={2}
              fill="url(#tempGradient)"
              dot={{ r: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
