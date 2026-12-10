"use client";

import { useState } from "react";
import { Eye, Ban, Search, ChevronDown, Euro, RotateCcw } from "lucide-react";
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
import { GuardDetailsModal } from "./guard-details-modal";
import { useGuardApprovalListQuery } from "@/redux/api/adminApi";
import { GuardApprovalModal } from "./guard-approval-modal";
import { GuardPermissionModal } from "./guard-permission-modal";

interface Guard {
  id: string;
  fullName: string;
  email: string;
  jobsComplete: number;
  earned: string;
  licenseType: string;
  guardCategory: string;
  rates: string;
  cancelled: number;
  phoneNumber: string;
  gender: string;
  age: number;
  experience: string;
  joinDate: string;
  flagged: number;
  rating: number;
  reviews: number;
  isBanned?: boolean;
}

const guardsData: Guard[] = Array.from({ length: 14 }, (_, i) => ({
  id: "2345",
  fullName: "Nina Collin",
  email: "ninacollin@example.com",
  jobsComplete: 123,
  earned: "€3200",
  licenseType: "ND License",
  guardCategory: "Event Guard",
  rates: "€25/hr",
  cancelled: 4,
  phoneNumber: "+32 473 25 68 42",
  gender: "Female",
  age: 32,
  experience: "4 years",
  joinDate: "11/10/2025",
  flagged: 6,
  rating: 4.9,
  reviews: 156,
  isBanned: i === 1,
}));

export function GuardsTable() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBanModalOpen, setBanIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGuard, setSelectedGuard] = useState<Guard | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState("15");
  const [isNdLicense, setIsNdLicense] = useState("");

  const { data, isLoading } = useGuardApprovalListQuery({
    page: currentPage,
    limit: rowsPerPage,
    // role: "client",
    hasGuardNdLicense: isNdLicense === "" ? undefined : isNdLicense,
    searchTerm: searchQuery || undefined,
  });

  const allApproveGuards: Report[] = data?.data?.data?.data || [];
  const pagination = data?.data?.data?.meta;
  const totalPages = pagination?.totalPage || 1;

  const filteredGuards = guardsData.filter(
    (guard) =>
      guard.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guard.email.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleViewDetails = (guard: Guard) => {
    setSelectedGuard(guard);
    setIsModalOpen(true);
  };
  const handlePermission = (guard: Guard) => {
    setSelectedGuard(guard);
    setBanIsModalOpen(true);
  };

  return (
    <div className="space-y-4">
      {/* Search and Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7280]" />
          <Input
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-[#F5F5F5] border-[#E5E5E5] rounded-md"
            style={{ borderRadius: "6px" }}
          />
        </div>
        <Select
          value={isNdLicense}
          onValueChange={(value) => {
            setIsNdLicense(value);
            setCurrentPage(1);
          }}
        >
          <SelectTrigger
            className="w-35 bg-[#0C0C0C] border-[#0C0C0C] text-white rounded-md  [&>span]:text-white"
            style={{ borderRadius: "6px" }}
          >
            <SelectValue
              className="placeholder:text-white"
              placeholder="License Type"
            />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="true">ND License</SelectItem>
            <SelectItem value="false">ZZP / Freelancer</SelectItem>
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
                  Full Name
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Email
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Jobs Complete
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Earned
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  License Type
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Guard Category & rates
                </TableHead>
                {/* <TableHead className="text-[#060709] text-base font-semibold">
                  Rates
                </TableHead> */}
                <TableHead className="text-[#060709] text-base font-semibold">
                  Cancelled
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allApproveGuards.map((guard, index) => (
                <TableRow key={index} className="bg-white hover:bg-[#FAFAFA]">
                  <TableCell className="text-[#060709] text-sm">
                    {guard?._id.slice(0, 3) + "..." + guard?._id.slice(-3)}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {guard?.fullName}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {guard?.email}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {guard?.totalCompleteService}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {guard?.earned}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {guard?.hasGuardNdLicense
                      ? "ND License"
                      : "ZZP / Freelancer"}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {guard?.hourlyRates?.map((service, index) => (
                      <div key={index + 1} className=" flex">
                        {index + 1}.{" "}
                        <span className="capitalize">{service?.guardType}</span>{" "}
                        - € {service?.rate}/hr
                      </div>
                    ))}
                    {/* {guard?.guardServices.map((service, index) => (
                      <p key={index + 1} className="capitalize">
                        {index + 1}. {service}
                      </p>
                    ))} */}
                  </TableCell>
                  {/* <TableCell className="text-[#060709] text-sm">
                    {guard.rates}
                  </TableCell> */}
                  <TableCell className="text-[#060709] text-sm">
                    {guard?.totalCancelService}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handlePermission(guard)}
                        className={`h-8 w-8 ${
                          guard.isBanned
                            ? "text-[#F64A56] hover:text-[#F64A56] hover:bg-[#F64A56]/10"
                            : "text-[#6B7280] hover:text-[#6B7280]"
                        }`}
                      >
                        {guard?.isBlocked ? (
                          <RotateCcw className=" text-[#17ab19]" />
                        ) : (
                          <Ban className=" text-[#F64A56]" />
                        )}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleViewDetails(guard)}
                      >
                        <Eye className="h-5 w-5 text-[#060709]" />
                      </Button>
                    </div>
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

      <GuardDetailsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        guard={selectedGuard}
        showActions={false}
      />
      <GuardPermissionModal
        isOpen={isBanModalOpen}
        onClose={() => setBanIsModalOpen(false)}
        guard={selectedGuard}
      />
    </div>
  );
}
