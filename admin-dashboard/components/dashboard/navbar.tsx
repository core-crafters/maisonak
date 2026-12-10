"use client";

import { PanelLeft } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { getImageUrl } from "@/redux/getBaseUrl";

interface NavbarProps {
  title: string;
  onMenuClick: () => void;
}

export function Navbar({ title, onMenuClick }: NavbarProps) {
  const userInfo = useSelector((state: RootState) => state.auth.userInfo);
  const imageUrl = getImageUrl(userInfo?.profileImage);
  // console.log(userInfo);

  return (
    <header className="h-16 bg-white border-b border-[#E5E5E5] flex items-center justify-between px-4 lg:px-6">
      <div className="flex items-center gap-4">
        <div className=" flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={onMenuClick}>
            <PanelLeft className="h-5 w-5" />
          </Button>

          <span className="text-[#060709] font-extrabold text-sm">{title}</span>
        </div>
      </div>

      {/* <Avatar className="h-10 w-10">
        <AvatarImage src="/admin-avatar.png" />
        <AvatarFallback>AD</AvatarFallback>
      </Avatar> */}
      <Link href="/settings">
        <Avatar className="h-10 w-10 border   ring  ring-text-sidebar-accent-foreground!">
          <AvatarImage src={imageUrl} className="object-cover" />
          <AvatarFallback className="bg-white text-black">
            {userInfo?.fullName?.slice(0, 2) || "A"}
          </AvatarFallback>
        </Avatar>
      </Link>
    </header>
  );
}
