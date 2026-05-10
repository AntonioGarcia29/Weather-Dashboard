"use client";

import { useMemo, useCallback } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import type { Forecast } from "@/core/entities/Weather";
import { weatherCodeToEmoji } from "@/core/entities/Weather";

interface ForecastChartProps {
  data: Forecast;
  isNight: boolean;
}

interface CustomTickProps {
  x?: string | number;
  y?: string | number;
  payload?: { value: string; index: number };
}

export default function ForecastChart({ data, isNight }: ForecastChartProps) {
  const chartData = useMemo(
    () =>
      data.map((day) => ({
        date: new Date(day.date).toLocaleDateString("en-US", {
          weekday: "short",
        }),
        Max: day.temperatureMax,
        Min: day.temperatureMin,
        weatherCode: day.weatherCode,
      })),
    [data]
  );

  const tickFill = isNight ? "#d1d5db" : "#666";

  const renderTick = useCallback(
    ({ x, y, payload }: CustomTickProps) => {
      if (!payload || x === undefined || y === undefined) return null;
      const item = chartData[payload.index];
      return (
        <g transform={`translate(${x},${y})`}>
          <text
            x={0}
            y={0}
            dy={16}
            textAnchor="middle"
            fill={tickFill}
            fontSize={12}
          >
            {payload.value}
          </text>
          <text x={0} y={0} dy={36} textAnchor="middle" fontSize={16}>
            {item ? weatherCodeToEmoji(item.weatherCode) : ""}
          </text>
        </g>
      );
    },
    [chartData, tickFill]
  );

  const cardBg = isNight ? "bg-gray-800/90" : "bg-white/90";
  const textColor = isNight ? "text-gray-100" : "text-gray-800";
  const gridStroke = isNight ? "#4b5563" : "#e5e7eb";
  const axisTickFill = isNight ? "#d1d5db" : "#666";

  return (
    <div className={`rounded-xl ${cardBg} p-6 shadow-lg backdrop-blur-sm`}>
      <h2 className={`mb-4 text-xl font-semibold ${textColor}`}>
        7-Day Forecast
      </h2>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ bottom: 30 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
            <XAxis
              dataKey="date"
              tick={renderTick}
              height={60}
              tickLine={false}
            />
            <YAxis unit="°C" tick={{ fill: axisTickFill }} />
            <Tooltip
              contentStyle={
                isNight
                  ? { backgroundColor: "#1f2937", border: "1px solid #374151", color: "#f3f4f6" }
                  : undefined
              }
            />
            <Legend wrapperStyle={isNight ? { color: "#d1d5db" } : undefined} />
            <Line
              type="monotone"
              dataKey="Max"
              stroke="#ef4444"
              strokeWidth={2}
              dot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="Min"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
