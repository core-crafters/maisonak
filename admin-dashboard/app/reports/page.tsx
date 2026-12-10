"use client";

import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { ReportsTable } from "@/components/dashboard/reports-table";

export default function ReportsPage() {
  return (
    <DashboardLayout title="Reports">
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-[#060709]">Reports</h2>
        <ReportsTable />
      </div>
    </DashboardLayout>
  );
}
