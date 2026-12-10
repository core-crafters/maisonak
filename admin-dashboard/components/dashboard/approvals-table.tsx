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
import { GuardApprovalModal } from "./guard-approval-modal";
import { RejectReasonModal } from "./reject-reason-modal";
import { useGuardRequestListQuery } from "@/redux/api/adminApi";
import { getAge } from "@/lib/getAge";

interface Guard {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  gender: string;
  age: number;
  licenseType: string;
  guardCategory: string;
  experience: string;
}

const guardsData: Guard[] = [
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    phoneNumber: "+32473256842",
    gender: "Female",
    age: 32,
    licenseType: "ND License",
    guardCategory: "Event Guard",
    experience: "4 years",
  },
  {
    id: "2345",
    fullName: "Thomas De Smet",
    email: "220thomas.desmet@mail.be",
    phoneNumber: "+32473256842",
    gender: "Female",
    age: 32,
    licenseType: "ZZP / Freelancer",
    guardCategory: "Event Guard",
    experience: "4 years",
  },
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    phoneNumber: "+32473256842",
    gender: "Female",
    age: 32,
    licenseType: "ND License",
    guardCategory: "Event Guard",
    experience: "4 years",
  },
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    phoneNumber: "+32473256842",
    gender: "Female",
    age: 32,
    licenseType: "ND License",
    guardCategory: "Event Guard",
    experience: "4 years",
  },
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    phoneNumber: "+32473256842",
    gender: "Female",
    age: 32,
    licenseType: "ZZP / Freelancer",
    guardCategory: "Event Guard",
    experience: "4 years",
  },
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    phoneNumber: "+32473256842",
    gender: "Female",
    age: 32,
    licenseType: "ND License",
    guardCategory: "Event Guard",
    experience: "4 years",
  },
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    phoneNumber: "+32473256842",
    gender: "Female",
    age: 32,
    licenseType: "ND License",
    guardCategory: "Event Guard",
    experience: "4 years",
  },
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    phoneNumber: "+32473256842",
    gender: "Female",
    age: 32,
    licenseType: "ND License",
    guardCategory: "Event Guard",
    experience: "4 years",
  },
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    phoneNumber: "+32473256842",
    gender: "Female",
    age: 32,
    licenseType: "ND License",
    guardCategory: "Event Guard",
    experience: "4 years",
  },
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    phoneNumber: "+32473256842",
    gender: "Female",
    age: 32,
    licenseType: "ND License",
    guardCategory: "Event Guard",
    experience: "4 years",
  },
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    phoneNumber: "+32473256842",
    gender: "Female",
    age: 32,
    licenseType: "ND License",
    guardCategory: "Event Guard",
    experience: "4 years",
  },
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    phoneNumber: "+32473256842",
    gender: "Female",
    age: 32,
    licenseType: "ND License",
    guardCategory: "Event Guard",
    experience: "4 years",
  },
];

export function ApprovalsTable({ myLimit }: { myLimit: number }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(myLimit || "15");
  const [searchQuery, setSearchQuery] = useState("");
  const [isNdLicense, setIsNdLicense] = useState("");

  const [selectedGuard, setSelectedGuard] = useState<Guard | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const { data, isLoading } = useGuardRequestListQuery({
    page: currentPage,
    limit: rowsPerPage,
    role: "guard",
    hasGuardNdLicense: isNdLicense === "" ? undefined : isNdLicense,
    searchTerm: searchQuery || undefined,
    // type: typeFilter === "all" ? undefined : typeFilter,
  });

  const allGuardApprovals: Report[] = data?.data?.data || [];
  const pagination = data?.data?.meta;
  const totalPages = pagination?.totalPage || 1;

  const handleViewDetails = (guard: Guard) => {
    setSelectedGuard(guard);
    setIsModalOpen(true);
  };

  const handleApprove = () => {
    console.log("Approved:", selectedGuard?.id);
    setIsModalOpen(false);
  };

  const handleReject = () => {
    setIsModalOpen(false);
    setIsRejectModalOpen(true);
  };

  const handleRejectSend = (reason: string) => {
    console.log("Rejected:", selectedGuard?.id, "Reason:", reason);
    setIsRejectModalOpen(false);
  };

  return (
    <div className="space-y-4">
      {/* Search and Filters */}

      {!myLimit && (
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
              className="pl-9 bg-[#F5F5F5] border border-[#E5E5E5] rounded-md"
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
      )}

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
                  Phone Number
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Gender
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Age
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  License Type
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Guard Category
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Experience
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allGuardApprovals.length === 0 && (
                <TableRow>
                  <TableCell colSpan={11} className="text-center py-10">
                    No data found
                  </TableCell>
                </TableRow>
              )}
              {allGuardApprovals.map((guard, index) => (
                <TableRow key={index} className="bg-white hover:bg-[#FAFAFA]">
                  <TableCell className="text-[#060709] text-sm">
                    {guard?._id.slice(0, 3) + "..." + guard?._id.slice(-3)}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm capitalize">
                    {guard?.fullName}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {guard?.email}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {guard?.phone}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm capitalize">
                    {guard?.gender}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {/* {guard?.age} */}
                    {getAge(guard?.dob)} year old
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {guard?.hasGuardNdLicense
                      ? "ND License"
                      : "ZZP / Freelancer"}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {guard?.guardServices.map((service, index) => (
                      <p key={index + 1} className="capitalize">
                        {index + 1}. {service}
                      </p>
                    ))}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {guard?.yearsOfExperience} Years
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleViewDetails(guard)}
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

        {!myLimit && (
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
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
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
        )}
      </div>

      <GuardApprovalModal
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        guard={selectedGuard}
        onApprove={handleApprove}
        onReject={handleReject}
      />

      <RejectReasonModal
        isOpen={isRejectModalOpen}
        onClose={() => setIsRejectModalOpen(false)}
        onSend={handleRejectSend}
      />
    </div>
  );
}
