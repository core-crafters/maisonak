"use client";

import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { AssignmentChangesTable } from "@/components/dashboard/assignment-changes-table";

export default function RemovedPage() {
  return (
    <DashboardLayout title="Removed by Clients">
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-[#060709]">
          Removed by Clients
        </h2>
        <AssignmentChangesTable title="Removed by Clients" />
      </div>
    </DashboardLayout>
  );
}
