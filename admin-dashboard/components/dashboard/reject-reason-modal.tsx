"use client";

import { useState } from "react";
import { X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  useClientRejectMutation,
  useGuardRejectMutation,
} from "@/redux/api/adminApi";
import { toast } from "sonner";

interface RejectReasonModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSend: (reason: string) => void;
  guard: {
    _id: string;
    fullName: string;
    email: string;
    phoneNumber: string;
  } | null;
  onApprove: () => void;
  onReject: () => void;
}

export function RejectReasonModal({
  isOpen,
  onClose,
  onSend,
  guard,
}: RejectReasonModalProps) {
  const [reason, setReason] = useState("");

  const handleSend = () => {
    onSend(reason);
    setReason("");
    onClose();
  };
  const [rejectClient] = useClientRejectMutation();

  const handleReject = async () => {
    const toastId = toast.loading("Rejecting...");

    try {
      const res = await rejectClient({ id: guard?._id }).unwrap();
      console.log(res);

      toast.success(res?.message || "Client approved successfully", {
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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-sm p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-0">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-semibold text-[#060709]">
              Reject Reason
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="p-6 pt-4 space-y-4">
          <div>
            <label className="font-semibold text-[#060709] mb-2 block">
              Reject Reason
            </label>
            <Textarea
              placeholder="Write Reason...."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="min-h-[100px] resize-none bg-[#F5F5F5] border-[#E5E5E5]"
            />
          </div>
          <Button
            onClick={handleSend}
            className="w-full h-12 bg-[#0C0C0C] text-white hover:bg-[#0C0C0C]/90"
          >
            Send
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
