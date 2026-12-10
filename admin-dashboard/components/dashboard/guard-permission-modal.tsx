"use client";

import { X, Mail, Phone, Upload, FileText, Download } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Separator } from "../ui/separator";
import { getImageUrl } from "@/redux/getBaseUrl";
import { toast } from "sonner";
import {
  useGuardAcceptMutation,
  useGuardblockMutation,
  useGuardRejectMutation,
} from "@/redux/api/adminApi";

interface GuardApprovalModalProps {
  isOpen: boolean;
  onClose: () => void;
  guard: {
    id: string;
    fullName: string;
    email: string;
    phoneNumber: string;
  } | null;
}

export function GuardPermissionModal({
  isOpen,
  onClose,
  guard,
}: GuardApprovalModalProps) {
  const [permissionGuard] = useGuardblockMutation();

  const handleApprove = async () => {
    const toastId = toast.loading("Processing...");

    try {
      const res = await permissionGuard({ id: guard?._id }).unwrap();
      console.log(res);

      toast.success(res?.message || "Guard approved successfully", {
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
      onClose();
    }
  };

  if (!guard) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-sm p-0 overflow-hidden">
        <DialogHeader className="p-6  pb-0">
          <DialogTitle className="text-xl font-bold pt-2 text-[#060709] ">
            Do you want to {guard?.isBlocked ? "unblock" : "block"}{" "}
            {guard?.fullName} ?
          </DialogTitle>
        </DialogHeader>

        <div className="p-6 pt-4">
          {/* Profile Section */}
          <div className="flex gap-2.5  mb-6     p-3">
            {/* <Avatar className="size-26 mb-3 rounded-lg">
              <AvatarImage src={getImageUrl(guard?.profileImage)} />
              <AvatarFallback>
                {guard?.fullName
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar> */}

            <div className="flex flex-col gap-2.5">
              <h3 className="text-xl font-bold text-[#060709]"></h3>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-6">
            <Button
              onClick={handleApprove}
              className={`flex-1 h-12 ${guard?.isBlocked ? "bg-[#00C05E] hover:bg-[#00C05E]/90" : "bg-red-600 hover:bg-red-600/70"}  text-white font-extrabold  cursor-pointer`}
            >
              {guard?.isBlocked ? "Unblock" : "Block"}
            </Button>
            <Button
              onClick={() => onClose()}
              variant="outline"
              className="flex-1 h-12 font-semibold border-black text-blackfont-extrabold  hover:bg-black/10 cursor-pointer"
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
