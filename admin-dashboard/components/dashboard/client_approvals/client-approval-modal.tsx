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
import { useClientAcceptMutation, useClientRejectMutation, useGuardAcceptMutation } from "@/redux/api/adminApi";

interface GuardApprovalModalProps {
  isOpen: boolean;
  onClose: () => void;
  guard: {
    id: string;
    fullName: string;
    email: string;
    phoneNumber: string;
  } | null;
  onApprove: () => void;
  onReject: () => void;
}

export function ClientApprovalModal({
  isOpen,
  onClose,
  guard,
  onApprove,
  onReject,
}: GuardApprovalModalProps) {
  const [approveGuard] = useClientAcceptMutation();
  const [rejectClient] = useClientRejectMutation();

  const handleApprove = async () => {
    const toastId = toast.loading("Approving...");

    try {
      const res = await approveGuard({ id: guard?._id }).unwrap();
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
    const handleReject = async () => {
      const toastId = toast.loading("Rejecting...");

      try {
        const res = await rejectClient({ id: guard?._id }).unwrap();
        console.log(res);

        toast.success(res?.message || "Client Rejected successfully", {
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
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-2xl font-bold text-[#060709] ">
            Client Details
          </DialogTitle>
        </DialogHeader>

        <div className="p-6 pt-4">
          {/* Profile Section */}
          <div className="flex gap-2.5  mb-6 border border-[#E5E5E5] rounded-lg  p-3">
            <Avatar className="size-26 mb-3 rounded-lg">
              <AvatarImage src={getImageUrl(guard?.profileImage)} />
              <AvatarFallback>
                {guard?.fullName
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>

            <div className="flex flex-col gap-2.5">
              <h3 className="text-xl font-bold text-[#060709]">
                {guard?.fullName}
              </h3>
              <p className="flex gap-2 text-[#717182] text-sm items-center">
                <Mail size={20} /> {guard?.email}
              </p>
              <p className="flex gap-2 text-[#717182] text-sm items-center">
                <Phone /> {guard?.phone}
              </p>
            </div>
          </div>

          {/* Details List */}
          {/* <div className="space-y-4 font-bold text-[#060709]">
            <div className="flex items-center justify-between ">
              <div className="flex items-center gap-3 ">
                <Mail className="h-5 w-5" />
                <span>Email :</span>
              </div>
              <span className="">user@exmaple.com</span>
            </div>
            <Separator />

            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3 ">
                <Phone className="h-5 w-5" />
                <span>Phone Number:</span>
              </div>
              <span className="text-[#060709]">+32 473 25 68 42</span>
            </div>
          </div>
          <Separator /> */}

          {/* Documents Section */}
          {(guard?.companyDocuments?.length > 0 ||
            guard?.diplomaDocuments?.length > 0) && (
            <div className="space-y-4 mt-6">
              <h3 className="text-lg font-semibold">Organisation Details</h3>

              {/* ND License */}
              {/* {guard?.ndLicenseDocuments && } */}
              {guard?.companyDocuments?.map((doc: string, index: number) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-red-100 p-2 rounded-full">
                      <FileText className="w-5 h-5 text-red-500" />
                    </div>

                    <div>
                      <p className="font-medium">Company Document</p>
                      <p className="text-sm text-gray-500">
                        {doc.split("/").pop()}
                      </p>
                    </div>
                  </div>

                  <a
                    href={getImageUrl(doc)}
                    download
                    target="_blank"
                    className="cursor-pointer"
                  >
                    <Download className="w-5 h-5 text-gray-600 hover:text-black" />
                  </a>
                </div>
              ))}

              {/* Diploma */}
              {guard?.diplomaDocuments?.map((doc: string, index: number) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-red-100 p-2 rounded-full">
                      <FileText className="w-5 h-5 text-red-500" />
                    </div>

                    <div>
                      <p className="font-medium">Security Guard Diploma</p>
                      <p className="text-sm text-gray-500">
                        {doc.split("/").pop()}
                      </p>
                    </div>
                  </div>

                  <a
                    href={getImageUrl(doc)}
                    download
                    target="_blank"
                    className="cursor-pointer"
                  >
                    <Download className="w-5 h-5 text-gray-600 hover:text-black" />
                  </a>
                </div>
              ))}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 mt-6">
            <Button
              onClick={handleApprove}
              className="flex-1 h-12 bg-[#00C05E] text-white font-extrabold hover:bg-[#00C05E]/90"
            >
              Approve
            </Button>
            <Button
              onClick={handleReject}
              variant="outline"
              className="flex-1 h-12 border-[#F64A56] text-[#F64A56] font-extrabold  hover:bg-[#F64A56]/10 "
            >
              Reject
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
