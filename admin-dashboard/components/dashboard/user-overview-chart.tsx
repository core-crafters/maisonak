"use client"

import { useState } from "react"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const data = [
  { month: "Jan", value: 650 },
  { month: "Feb", value: 620 },
  { month: "Mar", value: 680 },
  { month: "Apr", value: 640 },
  { month: "May", value: 700 },
  { month: "Jun", value: 720 },
  { month: "Jul", value: 850 },
  { month: "Aug", value: 750 },
  { month: "Sep", value: 680 },
  { month: "Oct", value: 720 },
  { month: "Nov", value: 690 },
  { month: "Dec", value: 710 },
]

export function UserOverviewChart() {
  const [filter, setFilter] = useState("client")

  return (
    <div
      className="bg-[#F5F5F5] border border-[#E5E5E5]  p-4 lg:p-6"
      style={{ borderRadius: "12px" }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-[#060709]">User Overview</h3>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-[100px] bg-[#0C0C0C] text-white border-[#0C0C0C] rounded-md">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="client">Client</SelectItem>
            <SelectItem value="guard">Guard</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="h-[250px] lg:h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#E5E5E5" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#E5E5E5" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#E5E5E5"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6B7280", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6B7280", fontSize: 12 }}
              domain={[0, 1000]}
              ticks={[0, 200, 400, 600, 800, 1000]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #E5E5E5",
                borderRadius: "8px",
              }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#060709"
              strokeWidth={2}
              fill="url(#colorValue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
