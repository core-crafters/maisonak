"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { JobsTable } from "@/components/dashboard/jobs-table"

export default function JobsPage() {
  return (
    <DashboardLayout title="Jobs Management">
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-[#060709]">Jobs Management</h2>
        <JobsTable />
      </div>
    </DashboardLayout>
  )
}
