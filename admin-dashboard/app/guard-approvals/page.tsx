"use client"

import { ApprovalsTable } from "@/components/dashboard/approvals-table";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";


export default function ApprovalsPage() {
  return (
    <DashboardLayout title="Guards Approvals">
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-[#060709]">
          Guards Approvals
        </h2>
        <ApprovalsTable />
      </div> 
    </DashboardLayout>
  );
}
