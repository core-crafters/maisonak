"use client";

import { use, useEffect, useState } from "react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  useCommissionPercentageQuery,
  useCommissionUpdateMutation,
} from "@/redux/api/adminApi";
import { toast } from "sonner";

export default function CommissionPage() {
  const { data, isLoading } = useCommissionPercentageQuery({});
  const [commissionPercentage] = useCommissionUpdateMutation();
  const [commission, setCommission] = useState(0);

  useEffect(() => {
    setCommission(data?.data?.adminCommitionPercentage || 0);
  }, [data]);
  const [isEditing, setIsEditing] = useState(false);

  const handleEdit = () => {
    if (isEditing) {
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  const commissionUpdate = async () => {
    const toastId = toast.loading("Commission is Updating...");

    try {
      const res = await commissionPercentage({
        adminCommitionPercentage: commission,
      }).unwrap();
      toast.success(res?.message || "Commission updated successfully", {
        id: toastId,
        duration: 2000,
      });
    } catch (error) {
      toast.error(
        error?.data?.message ||
          error?.data?.err?.message ||
          "There is a problem, please try later",
        {
          id: toastId,
          duration: 2000,
        },
      );
    } finally {
      setIsEditing(false);
    }
  };

  return (
    <DashboardLayout title="Commission Setup">
      <div className="max-w-sm space-y-4">
        <div className="space-y-2">
          <label className="text-lg font-extrabold text-[#060709]">
            Commission Percentage (%)
          </label>
          <Input
            type="number"
            value={commission}
            onChange={(e) => setCommission(e.target.value)}
            disabled={!isEditing}
            className="bg-[#F5F5F5] border border-[#E5E5E5] rounded-xl h-12 text-[#060709]"
            style={{ borderRadius: "12px" }}
          />
        </div>

        {isEditing ? (
          <Button
            onClick={commissionUpdate}
        
            className="w-full h-12 bg-[#0C0C0C] text-white hover:bg-[#1a1a1a] rounded-xl font-medium"
            style={{ borderRadius: "12px" }}
          >
            Edit
          </Button>
        ) : (
          <Button
            onClick={handleEdit}
            className="w-full h-12 bg-[#0C0C0C] text-white hover:bg-[#1a1a1a] rounded-xl font-medium"
            style={{ borderRadius: "12px" }}
          >
            Save
          </Button>
        )}
      </div>
    </DashboardLayout>
  );
}
