"use client";

import {
  X,
  Mail,
  Phone,
  Users,
  Calendar,
  Building2,
  Upload,
  Download,
  FileText,
  MessagesSquare,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { getImageUrl } from "@/redux/getBaseUrl";
import Link from "next/link";

interface ClientDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  client: {
    id: string;
    fullName: string;
    email: string;
    phoneNumber: string;
    gender: string;
    age: number;
    joinDate: string;
    companyName: string;
    image?: string;
  } | null;
}

export function ClientDetailsModal({
  isOpen,
  onClose,
  client,
}: ClientDetailsModalProps) {
  if (!client) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-2xl font-bold text-center text-[#060709]">
            Client Details
          </DialogTitle>
        </DialogHeader>

        {/* <div className="p-6 pt-4">
          <div className="flex flex-col items-center mb-6">
            <Avatar className="h-36 w-40 mb-3 rounded-lg">
              <AvatarImage src={`/woman-profile-5.png`} />
              <AvatarFallback>
                {client.fullName
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <h3 className="text-xl font-bold text-[#060709]">
              {client.fullName}
            </h3>
          </div>

          <div className="space-y-4 font-bold text-[#060709]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 ">
                <Building2 className="h-5 w-5" />
                <span>Company Name :</span>
              </div>
              <span className="text-[#060709]">{client.companyName}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 ">
                <Mail className="h-5 w-5" />
                <span>Email :</span>
              </div>
              <span className="text-[#060709]">{client.email}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 ">
                <Phone className="h-5 w-5" />
                <span>Phone Number:</span>
              </div>
              <span className="text-[#060709]">{client.phoneNumber}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 ">
                <Users className="h-5 w-5" />
                <span>Gender:</span>
              </div>
              <span className="text-[#060709]">{client.gender}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 ">
                <Calendar className="h-5 w-5" />
                <span>Age:</span>
              </div>
              <span className="text-[#060709]">{client.age} Years</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 ">
                <Calendar className="h-5 w-5" />
                <span>Join Date:</span>
              </div>
              <span className="text-[#060709]">{client.joinDate}</span>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="text-lg font-extrabold text-[#060709] mb-2">
              Uittreksel Handelsregister
            </h4>
            <div className="border border-dashed border-[#E5E5E5]  rounded-lg p-4 flex flex-col items-center">
              <Upload className="h-6 w-6 mb-2" />
              <span className="text-sm ">
                uitter_register.pdf
              </span>
            </div>
          </div>
        </div> */}
        <div className="p-6 pt-4">
          {/* Profile Section */}
          <div className="flex gap-2.5  mb-6 border border-[#E5E5E5] rounded-lg  p-3">
            <Avatar className="size-26 mb-3 rounded-lg  ">
              <AvatarImage src={getImageUrl(client?.profileImage)} />
              <AvatarFallback>
                {client?.fullName
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>

            <div className="flex    w-full items-center">
              <div className="flex flex-col gap-2.5 ">
                <h3 className="text-xl font-bold text-[#060709]">
                  {client?.fullName}
                </h3>
                <p className="flex gap-2 text-[#717182] text-sm items-center">
                  <Mail size={20} /> {client?.email}
                </p>
                <p className="flex gap-2 text-[#717182] text-sm items-center">
                  <Phone /> {client?.phone || "N/A"}
                </p>
              </div>
              <div className=" w-full flex justify-end  ">
                <Link href={`/chat/${client?._id}`}>
                <MessagesSquare /></Link>
              </div>
            </div>
          </div>

          {/* Details List */}
          {/* <div className="space-y-4 font-bold text-[#060709]">
                    <div className="flex items-center justify-between ">
                      <div className="flex items-center gap-3 ">
                        <Mail className="h-5 w-5" />
                        <span>Email :</span>
                      </div>
                      <span className="">user@exmaple.com</span>
                    </div>
                    <Separator />
        
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-3 ">
                        <Phone className="h-5 w-5" />
                        <span>Phone Number:</span>
                      </div>
                      <span className="text-[#060709]">+32 473 25 68 42</span>
                    </div>
                  </div>
                  <Separator /> */}

          {/* Documents Section */}
          {(client?.companyDocuments?.length > 0 ||
            client?.diplomaDocuments?.length > 0) && (
            <div className="space-y-4 mt-6">
              <h3 className="text-lg font-semibold">Organisation Details</h3>

              {/* ND License */}
              {/* {guard?.ndLicenseDocuments && } */}
              {client?.companyDocuments?.map((doc: string, index: number) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-red-100 p-2 rounded-full">
                      <FileText className="w-5 h-5 text-red-500" />
                    </div>

                    <div>
                      <p className="font-medium">Company Document</p>
                      <p className="text-sm text-gray-500">
                        {doc.split("/").pop()}
                      </p>
                    </div>
                  </div>

                  <a
                    href={getImageUrl(doc)}
                    download
                    target="_blank"
                    className="cursor-pointer"
                  >
                    <Download className="w-5 h-5 text-gray-600 hover:text-black" />
                  </a>
                </div>
              ))}

              {/* Diploma */}
              {/* {client?.diplomaDocuments?.map((doc: string, index: number) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-red-100 p-2 rounded-full">
                      <FileText className="w-5 h-5 text-red-500" />
                    </div>

                    <div>
                      <p className="font-medium">Security Guard Diploma</p>
                      <p className="text-sm text-gray-500">
                        {doc.split("/").pop()}
                      </p>
                    </div>
                  </div>

                  <a
                    href={getImageUrl(doc)}
                    download
                    target="_blank"
                    className="cursor-pointer"
                  >
                    <Download className="w-5 h-5 text-gray-600 hover:text-black" />
                  </a>
                </div>
              ))} */}
            </div>
          )}

          {/* Action Buttons */}
          {/* <div className="flex gap-3 mt-6">
                    <Button
                      onClick={handleApprove}
                      className="flex-1 h-12 bg-[#00C05E] text-white font-extrabold hover:bg-[#00C05E]/90"
                    >
                      Approve
                    </Button>
                    <Button
                      onClick={handleReject}
                      variant="outline"
                      className="flex-1 h-12 border-[#F64A56] text-[#F64A56] font-extrabold  hover:bg-[#F64A56]/10 "
                    >
                      Reject
                    </Button>
                  </div> */}
        </div>
      </DialogContent>
    </Dialog>
  );
}
