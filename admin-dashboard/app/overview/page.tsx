"use client"

import { Users, User, Shield, Euro } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { StatsCard } from "@/components/dashboard/stats-card"
import { UserOverviewChart } from "@/components/dashboard/user-overview-chart"
import { EarningOverviewChart } from "@/components/dashboard/earning-overview-chart"
import { PendingGuardsTable } from "@/components/dashboard/pending-guards-table"

export default function OverviewPage() {
  return (
    <DashboardLayout title="Overview">
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard title="Total Users" value="12223" icon={Users} />
          <StatsCard title="Clients" value="4567" icon={User} />
          <StatsCard title="Guards" value="1222" icon={Shield} />
          <StatsCard title="Earnings" value="€12334" icon={Euro} />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <UserOverviewChart />
          <EarningOverviewChart />
        </div>

        {/* Pending Guards Table */}
        <PendingGuardsTable />
      </div>
    </DashboardLayout>
  )
}
