"use client";

import { useState } from "react";
import { Eye, Ban, Search, RotateCcw } from "lucide-react";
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
import { ClientDetailsModal } from "./client-details-modal";
import { useClientApprovalListQuery } from "@/redux/api/adminApi";
import { getAge } from "@/lib/getAge";
import { ClientPermissionModal } from "./client-permission-modal";

interface Client {
  id: string;
  fullName: string;
  email: string;
  gender: string;
  age: number;
  joinDate: string;
  cancelled: number;
  reported: number;
  phoneNumber: string;
  companyName: string;
  isBanned?: boolean;
}

const clientsData: Client[] = [
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    gender: "Female",
    age: 35,
    joinDate: "11/11/25",
    cancelled: 4,
    reported: 4,
    phoneNumber: "+32 473 25 68 42",
    companyName: "Aloy Corp",
  },
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    gender: "Female",
    age: 35,
    joinDate: "11/11/25",
    cancelled: 4,
    reported: 4,
    phoneNumber: "+32 473 25 68 42",
    companyName: "Aloy Corp",
    isBanned: true,
  },
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    gender: "Female",
    age: 35,
    joinDate: "11/11/25",
    cancelled: 4,
    reported: 4,
    phoneNumber: "+32 473 25 68 42",
    companyName: "Aloy Corp",
  },
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    gender: "Female",
    age: 35,
    joinDate: "11/11/25",
    cancelled: 4,
    reported: 4,
    phoneNumber: "+32 473 25 68 42",
    companyName: "Aloy Corp",
  },
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    gender: "Female",
    age: 35,
    joinDate: "11/11/25",
    cancelled: 4,
    reported: 4,
    phoneNumber: "+32 473 25 68 42",
    companyName: "Aloy Corp",
  },
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    gender: "Female",
    age: 35,
    joinDate: "11/11/25",
    cancelled: 4,
    reported: 4,
    phoneNumber: "+32 473 25 68 42",
    companyName: "Aloy Corp",
  },
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    gender: "Female",
    age: 35,
    joinDate: "11/11/25",
    cancelled: 4,
    reported: 4,
    phoneNumber: "+32 473 25 68 42",
    companyName: "Aloy Corp",
  },
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    gender: "Female",
    age: 35,
    joinDate: "11/11/25",
    cancelled: 4,
    reported: 4,
    phoneNumber: "+32 473 25 68 42",
    companyName: "Aloy Corp",
  },
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    gender: "Female",
    age: 35,
    joinDate: "11/11/25",
    cancelled: 4,
    reported: 4,
    phoneNumber: "+32 473 25 68 42",
    companyName: "Aloy Corp",
  },
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    gender: "Female",
    age: 35,
    joinDate: "11/11/25",
    cancelled: 4,
    reported: 4,
    phoneNumber: "+32 473 25 68 42",
    companyName: "Aloy Corp",
  },
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    gender: "Female",
    age: 35,
    joinDate: "11/11/25",
    cancelled: 4,
    reported: 4,
    phoneNumber: "+32 473 25 68 42",
    companyName: "Aloy Corp",
  },
  {
    id: "2345",
    fullName: "Nina Collin",
    email: "ninacollin@example.com",
    gender: "Female",
    age: 35,
    joinDate: "11/11/25",
    cancelled: 4,
    reported: 4,
    phoneNumber: "+32 473 25 68 42",
    companyName: "Aloy Corp",
  },
];

export function ClientsTable() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isBanModalOpen, setBanIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState("15");
  const { data, isLoading } = useClientApprovalListQuery({
    page: currentPage,
    limit: rowsPerPage,
    // role: "client",
    // hasGuardNdLicense: isNdLicense === "" ? undefined : isNdLicense,
    searchTerm: searchQuery || undefined,
  });

  const allApproveClients: Report[] = data?.data?.data?.data || [];
  const pagination = data?.data?.data?.meta;
  const totalPages = pagination?.totalPage || 1;

  const filteredClients = clientsData.filter(
    (client) =>
      client.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  // const totalPages = Math.ceil(
  //   filteredClients.length / Number.parseInt(rowsPerPage),
  // );

  const handleViewDetails = (client: Client) => {
    setSelectedClient(client);
    setIsModalOpen(true);
  };
  const handlePermission = (client: Client) => {
    setSelectedClient(client);
    setBanIsModalOpen(true);
  };
  return (
    <div className="space-y-4">
      {/* Search */}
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
                  Gender
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Age
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Join Date
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Cancelled
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Reported
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allApproveClients.map((client, index) => (
                <TableRow key={index} className="bg-white hover:bg-[#FAFAFA]">
                  <TableCell className="text-[#060709] text-sm">
                    {client?._id.slice(0, 3) + "..." + client?._id.slice(-3)}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm capitalize">
                    {client.fullName}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {client.email}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {client?.gender}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {getAge(client?.dob)} year old
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {client?.createdAt.slice(0, 10)}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {client?.totalCancelService}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {client?.totalReport}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handlePermission(client)}
                      >
                        {client?.isBlocked ? (
                          <RotateCcw className=" text-[#17ab19]" />
                        ) : (
                          <Ban className=" text-[#F64A56]" />
                        )}

                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleViewDetails(client)}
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
              {"<<"}
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 bg-transparent"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              {"<"}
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

      <ClientDetailsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        client={selectedClient}
      />
      <ClientPermissionModal
        isOpen={isBanModalOpen}
        onClose={() => setBanIsModalOpen(false)}
        guard={selectedClient}
      />
    </div>
  );
}
