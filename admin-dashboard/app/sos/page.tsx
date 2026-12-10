"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { SOSTable } from "@/components/dashboard/sos-table"

export default function SOSPage() {
  return (
    <DashboardLayout title="SOS">
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-[#060709]">SOS</h2>
        <SOSTable />
      </div>
    </DashboardLayout>
  )
}
