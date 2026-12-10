"use client"

import { useState } from "react"
import { Eye, Search, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type AssignmentStatus = "Pending" | "Resolved"

interface AssignmentChange {
  id: string
  reportedBy: string
  userRole: string
  reportedUser: string
  reportedUserRole: string
  date: string
  status: AssignmentStatus
}

const statusColors: Record<AssignmentStatus, string> = {
  Pending: "#FFC107",
  Resolved: "#00C05E",
}

const generateAssignmentData = (): AssignmentChange[] => {
  const statuses: AssignmentStatus[] = ["Pending", "Resolved"]
  const userRoles = ["Client", "Guard"]

  return Array.from({ length: 15 }, (_, i) => ({
    id: "2345",
    reportedBy: "Nina Collin",
    userRole: userRoles[i % 2],
    reportedUser: "Mike Johnson",
    reportedUserRole: userRoles[(i + 1) % 2],
    date: "11/11/25",
    status: statuses[i % 2],
  }))
}

interface AssignmentChangesTableProps {
  title: string
}

export function AssignmentChangesTable({ title }: AssignmentChangesTableProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState("15")
  const [assignmentData] = useState(generateAssignmentData)

  const filteredData = assignmentData.filter(
    (item) =>
      item.reportedBy.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.reportedUser.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const totalPages = Math.ceil(filteredData.length / Number.parseInt(rowsPerPage))

  return (
    <div className="space-y-4">
      {/* Search and Filter */}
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
            className="w-[120px]  [&>span]:text-white bg-[#0C0C0C] border-[#0C0C0C] text-white rounded-md"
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
              {filteredData.map((item, index) => (
                <TableRow key={index} className="bg-white hover:bg-[#FAFAFA]">
                  <TableCell className="text-[#060709] text-sm">
                    {item.id}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {item.reportedBy}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {item.userRole}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {item.reportedUser}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {item.reportedUserRole}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {item.date}
                  </TableCell>
                  <TableCell>
                    <span
                      style={{ color: statusColors[item.status] }}
                      className="text-sm font-medium"
                    >
                      {item.status}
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
