"use client";

import { useState } from "react";
import { Eye, Search, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ReportDetailsModal } from "./report-details-modal";
import {
  useReportListQuery,
  useReportUpdateMutation,
} from "@/redux/api/adminApi";
import { toast } from "sonner";

type ReportStatus = "pending" | "resolved";

interface Report {
  id: string;
  reportedBy: string;
  userRole: string;
  reportedUser: string;
  reportedUserRole: string;
  date: string;
  status: ReportStatus;
  reason: string;
  dateReported: string;
  details: string;
  clientName: string;
  clientEmail: string;
  guardName: string;
  guardEmail: string;
}

const statusColors: Record<ReportStatus, string> = {
  pending: "#FFC107",
  resolved: "#00C05E",
};

const reportsData: Report[] = [
  {
    id: "2345",
    reportedBy: "Nina Collin",
    userRole: "Client",
    reportedUser: "Mike Johnson",
    reportedUserRole: "Guard",
    date: "11/11/25",
    status: "Pending",
    reason: "Did not show up",
    dateReported: "June 10, 2025",
    details:
      "Provider failed to show up for scheduled cleaning appointment without prior notice. Customer waited for 2 hours.",
    clientName: "Nina Colin",
    clientEmail: "sarah.johnson@email.com",
    guardName: "Mike Johnson",
    guardEmail: "mj01@email.com",
  },
  {
    id: "2345",
    reportedBy: "Nina Collin",
    userRole: "Guard",
    reportedUser: "Mike Johnson",
    reportedUserRole: "Client",
    date: "11/11/25",
    status: "Resolved",
    reason: "Did not show up",
    dateReported: "June 10, 2025",
    details:
      "Provider failed to show up for scheduled cleaning appointment without prior notice. Customer waited for 2 hours.",
    clientName: "Nina Colin",
    clientEmail: "sarah.johnson@email.com",
    guardName: "Mike Johnson",
    guardEmail: "mj01@email.com",
  },
  {
    id: "2345",
    reportedBy: "Nina Collin",
    userRole: "Client",
    reportedUser: "Mike Johnson",
    reportedUserRole: "Guard",
    date: "11/11/25",
    status: "Resolved",
    reason: "Did not show up",
    dateReported: "June 10, 2025",
    details:
      "Provider failed to show up for scheduled cleaning appointment without prior notice. Customer waited for 2 hours.",
    clientName: "Nina Colin",
    clientEmail: "sarah.johnson@email.com",
    guardName: "Mike Johnson",
    guardEmail: "mj01@email.com",
  },
  {
    id: "2345",
    reportedBy: "Nina Collin",
    userRole: "Client",
    reportedUser: "Mike Johnson",
    reportedUserRole: "Guard",
    date: "11/11/25",
    status: "Pending",
    reason: "Did not show up",
    dateReported: "June 10, 2025",
    details:
      "Provider failed to show up for scheduled cleaning appointment without prior notice. Customer waited for 2 hours.",
    clientName: "Nina Colin",
    clientEmail: "sarah.johnson@email.com",
    guardName: "Mike Johnson",
    guardEmail: "mj01@email.com",
  },
  {
    id: "2345",
    reportedBy: "Nina Collin",
    userRole: "Client",
    reportedUser: "Mike Johnson",
    reportedUserRole: "Guard",
    date: "11/11/25",
    status: "Resolved",
    reason: "Did not show up",
    dateReported: "June 10, 2025",
    details:
      "Provider failed to show up for scheduled cleaning appointment without prior notice. Customer waited for 2 hours.",
    clientName: "Nina Colin",
    clientEmail: "sarah.johnson@email.com",
    guardName: "Mike Johnson",
    guardEmail: "mj01@email.com",
  },
  {
    id: "2345",
    reportedBy: "Nina Collin",
    userRole: "Client",
    reportedUser: "Mike Johnson",
    reportedUserRole: "Guard",
    date: "11/11/25",
    status: "Pending",
    reason: "Did not show up",
    dateReported: "June 10, 2025",
    details:
      "Provider failed to show up for scheduled cleaning appointment without prior notice. Customer waited for 2 hours.",
    clientName: "Nina Colin",
    clientEmail: "sarah.johnson@email.com",
    guardName: "Mike Johnson",
    guardEmail: "mj01@email.com",
  },
  {
    id: "2345",
    reportedBy: "Nina Collin",
    userRole: "Client",
    reportedUser: "Mike Johnson",
    reportedUserRole: "Guard",
    date: "11/11/25",
    status: "Pending",
    reason: "Did not show up",
    dateReported: "June 10, 2025",
    details:
      "Provider failed to show up for scheduled cleaning appointment without prior notice. Customer waited for 2 hours.",
    clientName: "Nina Colin",
    clientEmail: "sarah.johnson@email.com",
    guardName: "Mike Johnson",
    guardEmail: "mj01@email.com",
  },
  {
    id: "2345",
    reportedBy: "Nina Collin",
    userRole: "Client",
    reportedUser: "Mike Johnson",
    reportedUserRole: "Guard",
    date: "11/11/25",
    status: "Resolved",
    reason: "Did not show up",
    dateReported: "June 10, 2025",
    details:
      "Provider failed to show up for scheduled cleaning appointment without prior notice. Customer waited for 2 hours.",
    clientName: "Nina Colin",
    clientEmail: "sarah.johnson@email.com",
    guardName: "Mike Johnson",
    guardEmail: "mj01@email.com",
  },
  {
    id: "2345",
    reportedBy: "Nina Collin",
    userRole: "Client",
    reportedUser: "Mike Johnson",
    reportedUserRole: "Guard",
    date: "11/11/25",
    status: "Pending",
    reason: "Did not show up",
    dateReported: "June 10, 2025",
    details:
      "Provider failed to show up for scheduled cleaning appointment without prior notice. Customer waited for 2 hours.",
    clientName: "Nina Colin",
    clientEmail: "sarah.johnson@email.com",
    guardName: "Mike Johnson",
    guardEmail: "mj01@email.com",
  },
  {
    id: "2345",
    reportedBy: "Nina Collin",
    userRole: "Client",
    reportedUser: "Mike Johnson",
    reportedUserRole: "Guard",
    date: "11/11/25",
    status: "Resolved",
    reason: "Did not show up",
    dateReported: "June 10, 2025",
    details:
      "Provider failed to show up for scheduled cleaning appointment without prior notice. Customer waited for 2 hours.",
    clientName: "Nina Colin",
    clientEmail: "sarah.johnson@email.com",
    guardName: "Mike Johnson",
    guardEmail: "mj01@email.com",
  },
  {
    id: "2345",
    reportedBy: "Nina Collin",
    userRole: "Client",
    reportedUser: "Mike Johnson",
    reportedUserRole: "Guard",
    date: "11/11/25",
    status: "Pending",
    reason: "Did not show up",
    dateReported: "June 10, 2025",
    details:
      "Provider failed to show up for scheduled cleaning appointment without prior notice. Customer waited for 2 hours.",
    clientName: "Nina Colin",
    clientEmail: "sarah.johnson@email.com",
    guardName: "Mike Johnson",
    guardEmail: "mj01@email.com",
  },
  {
    id: "2345",
    reportedBy: "Nina Collin",
    userRole: "Client",
    reportedUser: "Mike Johnson",
    reportedUserRole: "Guard",
    date: "11/11/25",
    status: "Resolved",
    reason: "Did not show up",
    dateReported: "June 10, 2025",
    details:
      "Provider failed to show up for scheduled cleaning appointment without prior notice. Customer waited for 2 hours.",
    clientName: "Nina Colin",
    clientEmail: "sarah.johnson@email.com",
    guardName: "Mike Johnson",
    guardEmail: "mj01@email.com",
  },
  {
    id: "2345",
    reportedBy: "Nina Collin",
    userRole: "Client",
    reportedUser: "Mike Johnson",
    reportedUserRole: "Guard",
    date: "11/11/25",
    status: "Resolved",
    reason: "Did not show up",
    dateReported: "June 10, 2025",
    details:
      "Provider failed to show up for scheduled cleaning appointment without prior notice. Customer waited for 2 hours.",
    clientName: "Nina Colin",
    clientEmail: "sarah.johnson@email.com",
    guardName: "Mike Johnson",
    guardEmail: "mj01@email.com",
  },
  {
    id: "2345",
    reportedBy: "Nina Collin",
    userRole: "Client",
    reportedUser: "Mike Johnson",
    reportedUserRole: "Guard",
    date: "11/11/25",
    status: "Resolved",
    reason: "Did not show up",
    dateReported: "June 10, 2025",
    details:
      "Provider failed to show up for scheduled cleaning appointment without prior notice. Customer waited for 2 hours.",
    clientName: "Nina Colin",
    clientEmail: "sarah.johnson@email.com",
    guardName: "Mike Johnson",
    guardEmail: "mj01@email.com",
  },
];

export function ReportsTable() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState("15");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [reports, setReports] = useState(reportsData);

  function cleanQueryParams(obj: Record<string, any>): Record<string, any> {
    return Object.fromEntries(
      Object.entries(obj).filter(([, value]) => value != null && value !== ""),
    );
  }

  // usage
  const params = {
    page: currentPage,
    limit: rowsPerPage,
    ...(searchQuery && { searchTerm: searchQuery }),
    ...(selectedStatus !== "all" && { status: selectedStatus }),
    // ...(isMultiple !== "all" && { isMultiBooking: isMultiple }),
  };

  const { data, isLoading } = useReportListQuery(cleanQueryParams(params));
  const [markAsResolved] = useReportUpdateMutation();

  const allReports: Report[] = data?.data?.result || [];
  const pagination = data?.data?.meta;
  const totalPages = pagination?.totalPage || 1;

  const filteredReports = reports.filter(
    (report) =>
      report.reportedBy.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.reportedUser.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // const totalPages = Math.ceil(
  //   filteredReports.length / Number.parseInt(rowsPerPage)
  // );

  const handleViewDetails = (report: Report) => {
    setSelectedReport(report);
    setIsModalOpen(true);
  };

  const handleMarkAsResolved = async (report: Report) => {
    const toastId = toast.loading("Marking as resolved...");
    try {
      const res = await markAsResolved(report._id).unwrap();
      toast.success(res.message, { id: toastId, duration: 2000 });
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
      setIsModalOpen(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Search and Filter */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full max-w-xs">
          <Search
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7280]"
          />
          <Input
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-[#F5F5F5] border-[#E5E5E5] rounded-md"
            style={{ borderRadius: "6px" }}
          />
        </div>

        <Select
          value={selectedStatus}
          onValueChange={(value) => {
            setSelectedStatus(value);
            setCurrentPage(1);
          }}
        >
          <SelectTrigger
            className="w-[120px] [&>span]:text-white bg-[#0C0C0C] border-[#0C0C0C] text-white rounded-md"
            style={{ borderRadius: "6px" }}
          >
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="resolved">Resolved</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl overflow-hidden border border-[#E5E5E5]">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-[#EFEFEF] hover:bg-[#EFEFEF]">
                <TableHead className="text-[#060709] text-base font-semibold">
                  ID
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Reported By
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  User Role
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Reported User
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  User Role
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Date
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Status
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allReports.map((report) => (
                <TableRow
                  key={report?._id}
                  className="bg-white hover:bg-[#FAFAFA]"
                >
                  <TableCell className="text-[#060709] text-sm">
                    {report?._id}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {report?.reportedId?.fullName}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm capitalize">
                    {report?.reportedId?.role}
                  </TableCell>
                  <TableCell className="text-[#f10707] text-sm">
                    {report?.reporterId?.fullName}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm capitalize">
                    {report?.reporterId?.role}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {/* {report.createdAt?.slice(0, 10)} */}
                    {report.createdAt?.split("T")[0]}
                  </TableCell>
                  <TableCell>
                    <span
                      style={{ color: statusColors[report.status] }}
                      className="text-sm font-medium capitalize"
                    >
                      {report.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleViewDetails(report)}
                    >
                      <Eye className="h-5 w-5 text-[#060709]" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-end gap-4 p-4 border-t border-[#E5E5E5]">
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#6B7280]">Rows per page</span>
            <Select value={rowsPerPage} onValueChange={setRowsPerPage}>
              <SelectTrigger className="w-[70px] h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="15">15</SelectItem>
                <SelectItem value="20">20</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <span className="text-sm text-[#6B7280]">
            Page {currentPage} of {totalPages}
          </span>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 bg-transparent"
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
            >
              {"<"}
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 bg-transparent"
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
            >
              {"<<"}
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 bg-transparent"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              {">"}
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 bg-transparent"
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
            >
              {">>"}
            </Button>
          </div>
        </div>
      </div>

      <ReportDetailsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        report={selectedReport}
        onMarkAsResolved={handleMarkAsResolved}
      />
    </div>
  );
}
