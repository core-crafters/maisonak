"use client"

import { X, MessageSquare, Check } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface Report {
  id: string
  reportedBy: string
  userRole: string
  reportedUser: string
  reportedUserRole: string
  date: string
  status: "pending" | "resolved"
  reason: string
  dateReported: string
  details: string
  clientName: string
  clientEmail: string
  guardName: string
  guardEmail: string
}

interface ReportDetailsModalProps {
  isOpen: boolean
  onClose: () => void
  report: Report | null
  onMarkAsResolved: (report: Report) => void
}

export function ReportDetailsModal({ isOpen, onClose, report, onMarkAsResolved }: ReportDetailsModalProps) {
  if (!report) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-2xl font-extrabold  text-[#060709]">
            Reports Details
          </DialogTitle>
        </DialogHeader>

        <div className="p-6 pt-4 space-y-4">
          {/* Report Information */}
          <div className="bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg p-4">
            <h4 className="font-extrabold text-xl text-[#060709] mb-3">
              Report information
            </h4>
            <div className="flex justify-between">
              <div>
                <p className="text-base font-bold">Reason</p>
                <p className="text-xl font-extrabold text-[#060709]">
                  {report.reason}
                </p>
              </div>
              <div className="text-right">
                <p className="text-base font-bold">Date Reported</p>
                <p className="text-xl font-extrabold text-[#060709]">
                  {report?.createdAt?.split("T")[0]}
                </p>
              </div>
            </div>
          </div>

          {/* Report Details */}
          <div className="bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg p-4">
            <h4 className="font-extrabold text-xl text-[#060709] mb-2">
              Report Details
            </h4>
            <p className="text-sm text-[#060709] leading-relaxed">
              {report.details}
            </p>
          </div>

          {/* Client and Guard Information */}
          <div className="grid grid-cols-2 gap-4">
            {[
              {
                title: "Guard information",
                data:
                  report.reporterId?.role === "guard"
                    ? report.reporterId
                    : report.reportedId,
                color: "#3083F9",
                hoverColor: "#2563EB",
              },
              {
                title: "Client information",
                data:
                  report.reporterId?.role === "client"
                    ? report.reporterId
                    : report.reportedId,
                color: "#F97316",
                hoverColor: "#EA580C",
              },
            ].map(({ title, data, color, hoverColor }) => (
              <div
                key={title}
                className="bg-[#F5F5F5] border border-[#E5E5E5] rounded-lg p-4"
              >
                <h4 className="font-extrabold text-xl text-[#060709] mb-2">
                  {title}
                </h4>

                <p className="text-lg font-extrabold text-[#060709]">
                  {data?.fullName || "N/A"}
                </p>

                <p className="text-sm font-bold mb-3">{data?.email || "N/A"}</p>

                <Link
                  href={`/chat/${data?._id}`}
                  className="w-full flex items-center justify-center text-white rounded-lg px-4 py-2"
                  style={{
                    backgroundColor: color,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = hoverColor;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = color;
                  }}
                >
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Contact
                </Link>
              </div>
            ))}
          </div>
          {/* Action Button */}
          {report.status === "pending" ? (
            <Button
              className="w-full h-12 text-lg bg-[#0C0C0C] hover:bg-[#1a1a1a] text-white rounded-lg font-medium"
              onClick={() => onMarkAsResolved(report)}
            >
              Mark As Resolved
            </Button>
          ) : (
            <Button
              onClick={onClose}
              className="w-full h-12 text-lg bg-[#00C05E] hover:bg-[#00A050] text-white rounded-lg font-medium"
            >
              <Check className="h-6 w-6 mr-2" />
              Resolved
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
