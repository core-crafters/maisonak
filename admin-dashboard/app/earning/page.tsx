"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { EarningsTable } from "@/components/dashboard/earnings-table"

export default function EarningPage() {
  return (
    <DashboardLayout title="Earning">
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-[#060709]">Earnings</h2>
        <EarningsTable />
      </div>
    </DashboardLayout>
  )
}
