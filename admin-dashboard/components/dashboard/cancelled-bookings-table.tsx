"use client"

import { useState } from "react"
import { Eye, Search, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type RefundStatus = "Pending" | "Refunded"
type CancelledBy = "Client" | "Guard"

interface CancelledBooking {
  id: string
  clientName: string
  guardName: string
  bookingTime: string
  cancelledAt: string
  cancelledBy: CancelledBy
  reason: string
  refundStatus: RefundStatus
}

const cancelledByColors: Record<CancelledBy, string> = {
  Client: "#3083F9",
  Guard: "#FD7B23",
}

const refundStatusColors: Record<RefundStatus, string> = {
  Pending: "#FFC107",
  Refunded: "#00C05E",
}

const cancelledBookingsData: CancelledBooking[] = [
  {
    id: "2345",
    clientName: "John Peters",
    guardName: "Alex McMahon",
    bookingTime: "20 Oct, 14:00-22:00",
    cancelledAt: "18 Oct, 09:42",
    cancelledBy: "Client",
    reason: "Change of plans",
    refundStatus: "Refunded",
  },
  {
    id: "2345",
    clientName: "John Peters",
    guardName: "Alex McMahon",
    bookingTime: "20 Oct, 14:00-22:00",
    cancelledAt: "18 Oct, 09:42",
    cancelledBy: "Guard",
    reason: "Change of plans",
    refundStatus: "Pending",
  },
  {
    id: "2345",
    clientName: "John Peters",
    guardName: "Alex McMahon",
    bookingTime: "20 Oct, 14:00-22:00",
    cancelledAt: "18 Oct, 09:42",
    cancelledBy: "Client",
    reason: "Change of plans",
    refundStatus: "Refunded",
  },
  {
    id: "2345",
    clientName: "John Peters",
    guardName: "Alex McMahon",
    bookingTime: "20 Oct, 14:00-22:00",
    cancelledAt: "18 Oct, 09:42",
    cancelledBy: "Guard",
    reason: "Change of plans",
    refundStatus: "Pending",
  },
  {
    id: "2345",
    clientName: "John Peters",
    guardName: "Alex McMahon",
    bookingTime: "20 Oct, 14:00-22:00",
    cancelledAt: "18 Oct, 09:42",
    cancelledBy: "Client",
    reason: "Change of plans",
    refundStatus: "Pending",
  },
  {
    id: "2345",
    clientName: "John Peters",
    guardName: "Alex McMahon",
    bookingTime: "20 Oct, 14:00-22:00",
    cancelledAt: "18 Oct, 09:42",
    cancelledBy: "Guard",
    reason: "Change of plans",
    refundStatus: "Pending",
  },
  {
    id: "2345",
    clientName: "John Peters",
    guardName: "Alex McMahon",
    bookingTime: "20 Oct, 14:00-22:00",
    cancelledAt: "18 Oct, 09:42",
    cancelledBy: "Client",
    reason: "Change of plans",
    refundStatus: "Refunded",
  },
  {
    id: "2345",
    clientName: "John Peters",
    guardName: "Alex McMahon",
    bookingTime: "20 Oct, 14:00-22:00",
    cancelledAt: "18 Oct, 09:42",
    cancelledBy: "Client",
    reason: "Change of plans",
    refundStatus: "Refunded",
  },
  {
    id: "2345",
    clientName: "John Peters",
    guardName: "Alex McMahon",
    bookingTime: "20 Oct, 14:00-22:00",
    cancelledAt: "18 Oct, 09:42",
    cancelledBy: "Guard",
    reason: "Change of plans",
    refundStatus: "Pending",
  },
  {
    id: "2345",
    clientName: "John Peters",
    guardName: "Alex McMahon",
    bookingTime: "20 Oct, 14:00-22:00",
    cancelledAt: "18 Oct, 09:42",
    cancelledBy: "Client",
    reason: "Change of plans",
    refundStatus: "Pending",
  },
  {
    id: "2345",
    clientName: "John Peters",
    guardName: "Alex McMahon",
    bookingTime: "20 Oct, 14:00-22:00",
    cancelledAt: "18 Oct, 09:42",
    cancelledBy: "Guard",
    reason: "Change of plans",
    refundStatus: "Refunded",
  },
  {
    id: "2345",
    clientName: "John Peters",
    guardName: "Alex McMahon",
    bookingTime: "20 Oct, 14:00-22:00",
    cancelledAt: "18 Oct, 09:42",
    cancelledBy: "Guard",
    reason: "Change of plans",
    refundStatus: "Refunded",
  },
  {
    id: "2345",
    clientName: "John Peters",
    guardName: "Alex McMahon",
    bookingTime: "20 Oct, 14:00-22:00",
    cancelledAt: "18 Oct, 09:42",
    cancelledBy: "Client",
    reason: "Change of plans",
    refundStatus: "Pending",
  },
  {
    id: "2345",
    clientName: "John Peters",
    guardName: "Alex McMahon",
    bookingTime: "20 Oct, 14:00-22:00",
    cancelledAt: "18 Oct, 09:42",
    cancelledBy: "Client",
    reason: "Change of plans",
    refundStatus: "Pending",
  },
]

export function CancelledBookingsTable() {
  const [searchQuery, setSearchQuery] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState("15")

  const filteredBookings = cancelledBookingsData.filter(
    (booking) =>
      booking.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.guardName.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const totalPages = Math.ceil(filteredBookings.length / Number.parseInt(rowsPerPage))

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
        <Select>
          <SelectTrigger
            className="w-[140px] [&>span]:text-white bg-[#0C0C0C] border-[#0C0C0C] text-white rounded-md"
            style={{ borderRadius: "6px" }}
          >
            <SelectValue placeholder="Cancelled By" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="client">Client</SelectItem>
            <SelectItem value="guard">Guard</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger
            className="w-[140px]  [&>span]:text-white bg-[#0C0C0C] border-[#0C0C0C] text-white rounded-md"
            style={{ borderRadius: "6px" }}
          >
            <SelectValue placeholder="Refund Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="refunded">Refunded</SelectItem>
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
                  Booking Time
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Cancelled at
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Cancelled by
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Reason
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Refund Status
                </TableHead>
                <TableHead className="text-[#060709] text-base font-semibold">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBookings.map((booking, index) => (
                <TableRow key={index} className="bg-white hover:bg-[#FAFAFA]">
                  <TableCell className="text-[#060709] text-sm">
                    {booking.id}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {booking.clientName}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {booking.guardName}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {booking.bookingTime}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {booking.cancelledAt}
                  </TableCell>
                  <TableCell>
                    <span
                      style={{ color: cancelledByColors[booking.cancelledBy] }}
                      className="text-sm font-medium"
                    >
                      {booking.cancelledBy}
                    </span>
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {booking.reason}
                  </TableCell>
                  <TableCell>
                    <span
                      style={{
                        color: refundStatusColors[booking.refundStatus],
                      }}
                      className="text-sm font-medium"
                    >
                      {booking.refundStatus}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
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
    </div>
  );
}
