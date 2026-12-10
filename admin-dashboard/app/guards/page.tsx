"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { GuardsTable } from "@/components/dashboard/guards-table"

export default function GuardsPage() {
  return (
    <DashboardLayout title="Guards">
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-[#060709]">Guards</h2>
        <GuardsTable />
      </div>
    </DashboardLayout>
  )
}
 