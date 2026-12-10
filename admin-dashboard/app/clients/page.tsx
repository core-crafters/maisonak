"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { ClientsTable } from "@/components/dashboard/clients-table"

export default function ClientsPage() {
  return (
    <DashboardLayout title="Clients">
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-[#060709]">Clients</h2>
        <ClientsTable />
      </div>
    </DashboardLayout>
  )
}
