"use client";

import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { CancelledBookingsTable } from "@/components/dashboard/cancelled-bookings-table";

export default function CancelledBookingsPage() {
  return (
    <DashboardLayout title="Cancelled Bookings">
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-[#060709]">
          Cancelled Bookings
        </h2>
        <CancelledBookingsTable />
      </div>
    </DashboardLayout>
  );
}
