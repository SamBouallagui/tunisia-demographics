"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface PieData {
  area: string;
  [key: string]: string | number;
}

interface PieChartProps {
  data: PieData[];
  colors: string[];
  title: string;
  dataKey: string;
}

export default function DistributionPieChart({
  data,
  colors,
  title,
  dataKey,
}: PieChartProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <h3 className="text-xl font-bold text-gray-800 mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={350}>
        <PieChart>
          <Pie
            data={data}
            dataKey={dataKey}
            nameKey="area"
            cx="50%"
            cy="50%"
            outerRadius={120}
            innerRadius={60}
            label={(entry) => {
              const e = entry as unknown as PieData & { percent?: number };
              return `${e.area}: ${((e.percent ?? 0) * 100).toFixed(1)}%`;
            }}
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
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
        </PieChart>
      </ResponsiveContainer>
      <p className="text-xs text-gray-500 mt-2 text-center">
        Source: Institut National de la Statistique (INS) Tunisie
      </p>
    </div>
  );
}
