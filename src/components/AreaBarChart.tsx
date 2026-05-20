"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface ChartData {
  year: string;
  [key: string]: string | number;
}

interface BarChartProps {
  data: ChartData[];
  bars: { key: string; color: string; name: string }[];
  title: string;
  yLabel?: string;
}

export default function AreaBarChart({
  data,
  bars,
  title,
  yLabel = "Count",
}: BarChartProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <h3 className="text-xl font-bold text-gray-800 mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="year" stroke="#6b7280" />
          <YAxis
            stroke="#6b7280"
            tickFormatter={(value) =>
              value >= 1000000
                ? `${(value / 1000000).toFixed(1)}M`
                : `${(value / 1000).toFixed(0)}K`
            }
          />
          <Tooltip
            formatter={(value) =>
              typeof value === "number" ? value.toLocaleString("fr-FR") : value
            }
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
            }}
          />
          <Legend />
          {bars.map((bar) => (
            <Bar
              key={bar.key}
              dataKey={bar.key}
              name={bar.name}
              fill={bar.color}
              radius={[4, 4, 0, 0]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
      <p className="text-xs text-gray-500 mt-2 text-center">
        Source: Institut National de la Statistique (INS) Tunisie
      </p>
    </div>
  );
}
