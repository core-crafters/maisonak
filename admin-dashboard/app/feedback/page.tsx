"use client";

import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { RattingTable } from "@/components/dashboard/ratting-table";

export default function ReportsPage() {
  return (
    <DashboardLayout title="Feedback">
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-[#060709]">Feedback</h2>
        <RattingTable />
      </div>
    </DashboardLayout>
  );
}
