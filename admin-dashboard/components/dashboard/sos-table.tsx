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
import { SOSDetailsModal } from "./sos-details-modal";
import { useSosListQuery } from "@/redux/api/adminApi";

type SOSStatus ="pending" | "active";

interface SOSAlert {
  id: string;
  clientName: string;
  email: string;
  phoneNumber: string;
  emergencyType: string;
  date: string;
  time: string;
  respondedGuard: string;
  status: SOSStatus;
  location: string;
  details: string;
}

const statusColors: Record<SOSStatus, string> = {
  pending: "#FFC107",
  active: "#00C05E",
  // "No Response": "#F64A56",
};

const sosData: SOSAlert[] = [
  {
    id: "2345",
    clientName: "Nina Collin",
    email: "ninacolliion@example.com",
    phoneNumber: "+32 472 65 43 21",
    emergencyType: "Personal Threat",
    date: "11/11/25",
    time: "01:00 PM",
    respondedGuard: "-",
    status: "Pending",
    location: "Markt 15, 8000 Bruges, Belgium",
    details:
      "Someone is following me on my way home. I feel very unsafe. Please send help immediately.",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    email: "ninacolliion@example.com",
    phoneNumber: "+32 472 65 43 21",
    emergencyType: "Personal Threat",
    date: "11/11/25",
    time: "01:00 PM",
    respondedGuard: "François Bernard",
    status: "Responded",
    location: "Markt 15, 8000 Bruges, Belgium",
    details:
      "Someone is following me on my way home. I feel very unsafe. Please send help immediately.",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    email: "ninacolliion@example.com",
    phoneNumber: "+32 472 65 43 21",
    emergencyType: "Personal Threat",
    date: "11/11/25",
    time: "01:00 PM",
    respondedGuard: "François Bernard",
    status: "Escalated",
    location: "Markt 15, 8000 Bruges, Belgium",
    details:
      "Someone is following me on my way home. I feel very unsafe. Please send help immediately.",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    email: "ninacolliion@example.com",
    phoneNumber: "+32 472 65 43 21",
    emergencyType: "Personal Threat",
    date: "11/11/25",
    time: "01:00 PM",
    respondedGuard: "-",
    status: "No Response",
    location: "Markt 15, 8000 Bruges, Belgium",
    details:
      "Someone is following me on my way home. I feel very unsafe. Please send help immediately.",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    email: "ninacolliion@example.com",
    phoneNumber: "+32 472 65 43 21",
    emergencyType: "Personal Threat",
    date: "11/11/25",
    time: "01:00 PM",
    respondedGuard: "François Bernard",
    status: "Responded",
    location: "Markt 15, 8000 Bruges, Belgium",
    details:
      "Someone is following me on my way home. I feel very unsafe. Please send help immediately.",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    email: "ninacolliion@example.com",
    phoneNumber: "+32 472 65 43 21",
    emergencyType: "Personal Threat",
    date: "11/11/25",
    time: "01:00 PM",
    respondedGuard: "François Bernard",
    status: "Responded",
    location: "Markt 15, 8000 Bruges, Belgium",
    details:
      "Someone is following me on my way home. I feel very unsafe. Please send help immediately.",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    email: "ninacolliion@example.com",
    phoneNumber: "+32 472 65 43 21",
    emergencyType: "Personal Threat",
    date: "11/11/25",
    time: "01:00 PM",
    respondedGuard: "-",
    status: "No Response",
    location: "Markt 15, 8000 Bruges, Belgium",
    details:
      "Someone is following me on my way home. I feel very unsafe. Please send help immediately.",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    email: "ninacolliion@example.com",
    phoneNumber: "+32 472 65 43 21",
    emergencyType: "Personal Threat",
    date: "11/11/25",
    time: "01:00 PM",
    respondedGuard: "François Bernard",
    status: "Responded",
    location: "Markt 15, 8000 Bruges, Belgium",
    details:
      "Someone is following me on my way home. I feel very unsafe. Please send help immediately.",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    email: "ninacolliion@example.com",
    phoneNumber: "+32 472 65 43 21",
    emergencyType: "Personal Threat",
    date: "11/11/25",
    time: "01:00 PM",
    respondedGuard: "-",
    status: "Pending",
    location: "Markt 15, 8000 Bruges, Belgium",
    details:
      "Someone is following me on my way home. I feel very unsafe. Please send help immediately.",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    email: "ninacolliion@example.com",
    phoneNumber: "+32 472 65 43 21",
    emergencyType: "Personal Threat",
    date: "11/11/25",
    time: "01:00 PM",
    respondedGuard: "-",
    status: "Pending",
    location: "Markt 15, 8000 Bruges, Belgium",
    details:
      "Someone is following me on my way home. I feel very unsafe. Please send help immediately.",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    email: "ninacolliion@example.com",
    phoneNumber: "+32 472 65 43 21",
    emergencyType: "Personal Threat",
    date: "11/11/25",
    time: "01:00 PM",
    respondedGuard: "-",
    status: "No Response",
    location: "Markt 15, 8000 Bruges, Belgium",
    details:
      "Someone is following me on my way home. I feel very unsafe. Please send help immediately.",
  },
  {
    id: "2345",
    clientName: "Nina Collin",
    email: "ninacolliion@example.com",
    phoneNumber: "+32 472 65 43 21",
    emergencyType: "Personal Threat",
    date: "11/11/25",
    time: "01:00 PM",
    respondedGuard: "-",
    status: "Pending",
    location: "Markt 15, 8000 Bruges, Belgium",
    details:
      "Someone is following me on my way home. I feel very unsafe. Please send help immediately.",
  },
];

export function SOSTable() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSOS, setSelectedSOS] = useState(null);
  

  const [selectedStatus, setSelectedStatus] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState("15");
  const { data, isLoading } = useSosListQuery({
    page: currentPage,
    limit: rowsPerPage,
    searchTerm: searchQuery || undefined,
    status: selectedStatus === "all" ? undefined : selectedStatus,
  });

  const allSos: SOSAlert[] = data?.data?.data || [];
  const pagination = data?.data?.meta;
  const totalPages = pagination?.totalPage || 1;

  // const totalPages = Math.ceil(filteredSOS.length / Number.parseInt(rowsPerPage))

  const handleViewDetails = (sos: SOSAlert) => {
    setSelectedSOS(sos);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-4">
      {/* Search and Filter */}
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
                  Email
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Phone Number
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Emergency Type
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Date
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Time
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Responded Guard
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Status
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allSos.map((sos) => (
                <TableRow
                  key={sos?._id}
                  className="bg-white hover:bg-[#FAFAFA]"
                >
                  <TableCell className="text-[#060709] text-sm">
                    {sos?._id.slice(0, 3) + "..." + sos?._id.slice(-3)}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {sos?.clientId?.fullName}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {sos?.clientId?.email}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {sos?.clientId?.phone}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {sos.emergencyType}(Rakib dibe)
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {sos?.createdAt?.slice(0, 10)}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {sos?.createdAt?.slice(11, 19)}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {sos?.guardIds.length > 0
                      ? sos?.guardIds[0]?.fullName
                      : "-"}
                  </TableCell>
                  <TableCell>
                    <span
                      style={{ color: statusColors[sos?.status] }}
                      className="text-sm font-medium capitalize"
                    >
                      {sos.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleViewDetails(sos)}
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

      <SOSDetailsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        sos={selectedSOS}
      />
    </div>
  );
}
