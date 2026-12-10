import { ApprovalsTable } from "@/components/dashboard/approvals-table";
import { ClientApprovalsTable } from "@/components/dashboard/client_approvals/client-approvals-table";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import React from "react";

const ClientApporvalPage = () => {
  return (
    <DashboardLayout title="Client Apporvals">
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-[#060709]">
          Client Approvals
        </h2>
        <ClientApprovalsTable />
      </div>
    </DashboardLayout>
  );
};

export default ClientApporvalPage;
