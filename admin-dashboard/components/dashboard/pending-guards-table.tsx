"use client";

import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ApprovalsTable } from "./approvals-table";

const pendingGuards = [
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
];

export function PendingGuardsTable() {
  return (
    <div className=" overflow-hidden ">
      <div className="pb-4">
        <h3 className="text-lg font-extrabold text-[#060709]">
          Recent Pending Guards
        </h3>
      </div>

      {/* <div className="bg-white rounded-xl overflow-hidden border border-[#E5E5E5]">
        <div className="overflow-x-auto ">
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
              {pendingGuards.map((guard, index) => (
                <TableRow key={index} className="bg-white hover:bg-[#FAFAFA]">
                  <TableCell className="text-[#060709] text-sm">
                    {guard.id}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {guard.fullName}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {guard.email}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {guard.phoneNumber}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {guard.gender}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {guard.age}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {guard.licenseType}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {guard.guardCategory}
                  </TableCell>
                  <TableCell className="text-[#060709] text-sm">
                    {guard.experience}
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
      </div> */}
      <ApprovalsTable myLimit={5} />
    </div>
  );
}
