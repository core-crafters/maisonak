"use client";

import { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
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
import { useEarningListQuery } from "@/redux/api/adminApi";

interface Earning {
  id: string;
  clientName: string;
  amount: string;
  date: string;
}

const earningsData: Earning[] = Array.from({ length: 15 }, () => ({
  id: "2345",
  clientName: "Nina Collin",
  amount: "€500",
  date: "11/11/25",
}));

export function EarningsTable() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState("15");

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
    // ...(selectedStatus !== "all" && { status: selectedStatus }),
    // ...(isMultiple !== "all" && { isMultiBooking: isMultiple }),
  };

  const { data, isLoading } = useEarningListQuery(cleanQueryParams(params));

  const allEarnings: Earning[] = data?.data?.data || [];
  const pagination = data?.data?.meta;
  const totalPages = pagination?.totalPage || 1;

  const filteredEarnings = earningsData.filter((earning) =>
    earning.clientName.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="space-y-4">
      {/* Search and Filter */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7280]" />
          <Input
            placeholder="Search..."
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="pl-9 bg-[#F5F5F5] border-[#E5E5E5] rounded-md"
            style={{ borderRadius: "6px" }}
          />
        </div>
        {/* <Select>
          <SelectTrigger
            className="w-[120px] [&>span]:text-white bg-[#0C0C0C] border-[#0C0C0C] text-white rounded-md"
            style={{ borderRadius: "6px" }}
          >
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
          </SelectContent>
        </Select> */}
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
                  Amount
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Date
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEarnings.map((earning, index) => (
                <TableRow key={index} className="bg-white hover:bg-[#FAFAFA]">
                  <TableCell className="text-[#060709] text-sm">
                    {earning.id}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {earning.clientName}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {earning.amount}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {earning.date}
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
              <SelectTrigger className="w-17.5 h-8">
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
