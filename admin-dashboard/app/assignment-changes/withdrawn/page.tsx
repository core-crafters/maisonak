"use client";

import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { AssignmentChangesTable } from "@/components/dashboard/assignment-changes-table";

export default function WithdrawnPage() {
  return (
    <DashboardLayout title="Withdrawn by Guards">
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-[#060709]">
          Withdrawn by Guards
        </h2>
        <AssignmentChangesTable title="Withdrawn by Guards" />
      </div>
    </DashboardLayout>
  );
}
