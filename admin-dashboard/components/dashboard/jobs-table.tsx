"use client";

import { useState } from "react";
import { Eye, Search, ChevronDown, MoreHorizontal } from "lucide-react";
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
import { useJobListQuery } from "@/redux/api/adminApi";

type JobType = "Single" | "Teams";
type JobStatus = "active" | "pending";

interface Job {
  id: string;
  clientName: string;
  guardName: string;
  jobType: JobType;
  amount: string;
  startTime: string;
  endTime: string;
  date: string;
  status: JobStatus;
}

const jobTypeColors: Record<JobType, string> = {
  Single: "#236FB8",
  Teams: "#FD7B23",
};

const statusColors: Record<JobStatus, string> = {
  active: "#00C05E",
  pending: "#FD7B23",
};

const jobsData: Job[] = [
  {
    id: "2345",
    clientName: "Nina Collin",
    guardName: "Mike Johnson",
    jobType: "Single",
    amount: "€500",
    startTime: "09:00 AM",
    endTime: "01:00 PM",
    date: "11/11/25",
    status: "Active",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    guardName: "Mike Johnson",
    jobType: "Teams",
    amount: "€1500",
    startTime: "09:00 AM",
    endTime: "01:00 PM",
    date: "11/11/25",
    status: "Completed",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    guardName: "Mike Johnson",
    jobType: "Single",
    amount: "€500",
    startTime: "09:00 AM",
    endTime: "01:00 PM",
    date: "11/11/25",
    status: "Cancelled",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    guardName: "Mike Johnson",
    jobType: "Single",
    amount: "€500",
    startTime: "09:00 AM",
    endTime: "01:00 PM",
    date: "11/11/25",
    status: "Upcoming",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    guardName: "Mike Johnson",
    jobType: "Teams",
    amount: "€1500",
    startTime: "09:00 AM",
    endTime: "01:00 PM",
    date: "11/11/25",
    status: "Active",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    guardName: "Mike Johnson",
    jobType: "Teams",
    amount: "€500",
    startTime: "09:00 AM",
    endTime: "01:00 PM",
    date: "11/11/25",
    status: "Active",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    guardName: "Mike Johnson",
    jobType: "Single",
    amount: "€500",
    startTime: "09:00 AM",
    endTime: "01:00 PM",
    date: "11/11/25",
    status: "Active",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    guardName: "Mike Johnson",
    jobType: "Single",
    amount: "€500",
    startTime: "09:00 AM",
    endTime: "01:00 PM",
    date: "11/11/25",
    status: "Active",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    guardName: "Mike Johnson",
    jobType: "Teams",
    amount: "€500",
    startTime: "09:00 AM",
    endTime: "01:00 PM",
    date: "11/11/25",
    status: "Active",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    guardName: "Mike Johnson",
    jobType: "Single",
    amount: "€500",
    startTime: "09:00 AM",
    endTime: "01:00 PM",
    date: "11/11/25",
    status: "Active",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    guardName: "Mike Johnson",
    jobType: "Single",
    amount: "€500",
    startTime: "09:00 AM",
    endTime: "01:00 PM",
    date: "11/11/25",
    status: "Active",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    guardName: "Mike Johnson",
    jobType: "Single",
    amount: "€500",
    startTime: "09:00 AM",
    endTime: "01:00 PM",
    date: "11/11/25",
    status: "Active",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    guardName: "Mike Johnson",
    jobType: "Teams",
    amount: "€500",
    startTime: "09:00 AM",
    endTime: "01:00 PM",
    date: "11/11/25",
    status: "Active",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    guardName: "Mike Johnson",
    jobType: "Teams",
    amount: "€500",
    startTime: "09:00 AM",
    endTime: "01:00 PM",
    date: "11/11/25",
    status: "Active",
  },
];

export function JobsTable() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState("15");

  const [selectedStatus, setSelectedStatus] = useState("");
  const [isMultiple, setIsMultiple] = useState("");
  const parseBoolean = (value) => {
    if (value === "all") return undefined;
    return value === "";
  };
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
  ...(isMultiple !== "all" && { isMultiBooking: isMultiple }),
};

const { data, isLoading } = useJobListQuery(cleanQueryParams(params));

  const allJobs: Job[] = data?.data?.data || [];
  const pagination = data?.data?.meta;
  const totalPages = pagination?.totalPage || 1;

  return (
    <div className="space-y-4">
      {/* Search and Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7280]" />
          <Input
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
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
            <SelectItem value="active">active</SelectItem>
          </SelectContent>
        </Select>
        <Select
          value={isMultiple}
          onValueChange={(value) => {
            setIsMultiple(value);
            setCurrentPage(1);
          }}
        >
          <SelectTrigger
            className="w-[120px] [&>span]:text-white bg-[#0C0C0C] border-[#0C0C0C] text-white rounded-md"
            style={{ borderRadius: "6px" }}
          >
            <SelectValue placeholder="Job Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="false">Single</SelectItem>
            <SelectItem value="true">Multiple</SelectItem>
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
                  Client Name
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Guard Name
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Job Type
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Guard Amount
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Admin Amount
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Start Time
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  End Time
                </TableHead>
                {/* <TableHead className="text-[#060709] text-base font-semibold">
                  Date
                </TableHead> */}
                <TableHead className="text-[#060709] text-base font-semibold">
                  Status
                </TableHead>
                {/* <TableHead className="text-[#060709] text-base font-semibold">
                  Action
                </TableHead> */}
              </TableRow>
            </TableHeader>
            <TableBody>
              {allJobs.map((job, index) => (
                <TableRow
                  key={job?._id}
                  className="bg-white hover:bg-[#FAFAFA]"
                >
                  <TableCell className="text-[#060709] text-sm">
                    {job?._id}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {job?.clientId?.fullName}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {job?.guardId[0]?.fullName}
                  </TableCell>
                  <TableCell>
                    <span
                      // style={{
                      //   color: jobTypeColors[job?.guardServiceCategory],
                      // }}
                      className="text-sm font-medium"
                    >
                      {job?.guardServiceCategory}
                    </span>
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    € {job?.fare}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    € {((job?.netFare || 0) - (job?.fare || 0)).toFixed(2)}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {new Date(job?.startDate).toLocaleDateString("en-US", {
                      weekday: "short",
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}

                    {" • "}

                    {new Date(job?.startTime).toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                    })}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {/* {job?.endDate.slice(0, 10)}
                    {job?.endTime.slice(11, 17)} */}
                    {new Date(job?.endDate).toLocaleDateString("en-US", {
                      weekday: "short",
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}

                    {" • "}

                    {new Date(job?.endTime).toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                    })}
                  </TableCell>
                  {/* <TableCell className="text-[#060709] text-sm">
                    {job.date}
                  </TableCell> */}
                  <TableCell>
                    <span
                      style={{ color: statusColors[job.status] }}
                      className="text-sm font-medium capitalize"
                    >
                      {job?.status}
                    </span>
                  </TableCell>
                  {/* <TableCell>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Eye className="h-5 w-5 text-[#060709]" />
                      </Button>
                      {index === 0 && (
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-5 w-5 text-[#060709]" />
                        </Button>
                      )}
                    </div>
                  </TableCell> */}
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
    </div>
  );
}
