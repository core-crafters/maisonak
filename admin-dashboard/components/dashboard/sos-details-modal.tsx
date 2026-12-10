"use client";

import { X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import MapView from "./MapView";

interface SOSDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  sos: {
    id: string;
    clientName: string;
    location: string;
    details: string;
  } | null;
}

export function SOSDetailsModal({
  isOpen,
  onClose,
  sos,
}: SOSDetailsModalProps) {
  if (!sos) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-sm p-0 overflow-hidden">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-2xl font-bold text-center text-[#060709]">
            SOS Details
          </DialogTitle>
        </DialogHeader>

        <div className="p-6 pt-4">
          {/* Location */}
          <div className="mb-4">
            <h4 className="font-extrabold text-lg text-[#060709] mb-1">
              Client Location
            </h4>
            <p className="font-bold text-[#060709]">{sos?.location?.address}</p>
          </div>

          {/* Map */}
          <div className="mb-4 rounded-lg overflow-hidden border border-[#E5E5E5]">
            {/* <img
              src="/map-bruges-belgium-location-marker.jpg"
              alt="Location map"
              className="w-full h-[180px] object-cover"
            /> */}
            <MapView location={sos?.location} />
          </div>

          {/* Details */}
          <div>
            <h4 className="font-extrabold text-xl text-[#060709] mb-2">
              Details
            </h4>
            <p className="font-bold text-[#060709] leading-relaxed">
              {sos?.sosId?.description}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
