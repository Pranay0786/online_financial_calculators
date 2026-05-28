"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { compactInr } from "@/lib/helpers/formatters";

const lineColors = ["#047857", "#2563eb", "#f59e0b"];

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-xl">
      {label ? <p className="mb-2 text-xs font-bold text-slate-500">{label}</p> : null}
      <div className="grid gap-1">
        {payload.map((item) => (
          <p key={`${item.name}-${item.value}`} className="text-sm font-semibold text-slate-800">
            {item.name}: {compactInr(Number(item.value))}
          </p>
        ))}
      </div>
    </div>
  );
}

function Donut({ chart }) {
  const data = chart.items.map((item) => ({ ...item, value: Math.max(0, item.value) }));

  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="label"
          innerRadius="58%"
          outerRadius="82%"
          paddingAngle={3}
          animationDuration={650}
        >
          {data.map((item) => (
            <Cell key={item.label} fill={item.color} />
          ))}
        </Pie>
        <Tooltip content={<ChartTooltip />} />
        <Legend iconType="circle" />
      </PieChart>
    </ResponsiveContainer>
  );
}

function Bars({ chart }) {
  const data = chart.items.map((item) => ({ name: item.label, value: Math.max(0, item.value), color: item.color }));

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
        <YAxis tickFormatter={compactInr} tick={{ fontSize: 12 }} width={70} />
        <Tooltip content={<ChartTooltip />} />
        <Bar dataKey="value" radius={[8, 8, 0, 0]} animationDuration={650}>
          {data.map((item) => (
            <Cell key={item.name} fill={item.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

function Trend({ trend }) {
  const keys = trend.keys || ["value"];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={trend.items} margin={{ top: 10, right: 12, left: 0, bottom: 10 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
        <XAxis dataKey="label" tick={{ fontSize: 12 }} minTickGap={22} />
        <YAxis tickFormatter={compactInr} tick={{ fontSize: 12 }} width={70} />
        <Tooltip content={<ChartTooltip />} />
        <Legend />
        {keys.map((key, index) => (
          <Line
            key={key}
            type="monotone"
            dataKey={key}
            stroke={lineColors[index % lineColors.length]}
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 5 }}
            animationDuration={700}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}

export default function ChartSection({ chart, trend }) {
  if (!chart) return null;

  return (
    <div className="grid gap-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4">
          <p className="text-sm font-bold text-slate-900">Visual breakdown</p>
          <p className="text-xs text-slate-500">Interactive chart with tooltips and legends.</p>
        </div>
        {chart.type === "donut" ? <Donut chart={chart} /> : <Bars chart={chart} />}
      </div>
      {trend ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4">
            <p className="text-sm font-bold text-slate-900">Projected trend</p>
            <p className="text-xs text-slate-500">Year-by-year view based on your assumptions.</p>
          </div>
          <Trend trend={trend} />
        </div>
      ) : null}
    </div>
  );
}
