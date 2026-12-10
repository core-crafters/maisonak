"use client"

import { useState } from "react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const data = [
  { month: "Jan", value: 750 },
  { month: "Feb", value: 850 },
  { month: "Mar", value: 800 },
  { month: "Apr", value: 700 },
  { month: "May", value: 850 },
  { month: "Jun", value: 650 },
  { month: "Jul", value: 750 },
  { month: "Aug", value: 850 },
  { month: "Sep", value: 700 },
  { month: "Oct", value: 800 },
  { month: "Nov", value: 850 },
  { month: "Dec", value: 900 },
]

export function EarningOverviewChart() {
  const [year, setYear] = useState("2025")

  return (
    <div
      className="bg-[#F5F5F5] border border-[#E5E5E5]  p-4 lg:p-6"
      style={{ borderRadius: "12px" }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-[#060709]">
          Earning Overview
        </h3>
        <Select value={year} onValueChange={setYear}>
          <SelectTrigger className="w-[90px] bg-[#0C0C0C] text-white border-[#0C0C0C] rounded-md">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2025">2025</SelectItem>
            <SelectItem value="2024">2024</SelectItem>
            <SelectItem value="2023">2023</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="h-[250px] lg:h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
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
            <Bar dataKey="value" fill="#0C0C0C" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
