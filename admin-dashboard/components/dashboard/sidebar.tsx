"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutGrid,
  ClipboardCheck,
  Shield,
  User,
  AlertTriangle,
  Briefcase,
  Euro,
  MessageSquare,
  Grid3X3,
  Percent,
  Flag,
  XCircle,
  Star,
  ChevronDown,
  Settings,
  ChevronUp,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { useDispatch, useSelector } from "react-redux";
import { getImageUrl } from "@/redux/getBaseUrl";
import { RootState } from "@/redux/store";
import { SidebarMenuButton, SidebarProvider } from "../ui/sidebar";
import { toast } from "sonner";
import Cookies from "universal-cookie";
import { clearAuth } from "@/redux/slices/authSlice";
import { Button } from "../ui/button";

const menuItems = [
  { name: "Overview", href: "/overview", icon: LayoutGrid },
  { name: "Guard Approvals", href: "/guard-approvals", icon: ClipboardCheck },
  { name: "Client Approvals", href: "/client-approvals", icon: ClipboardCheck },
  { name: "Guards", href: "/guards", icon: Shield },
  { name: "Clients", href: "/clients", icon: User },
  { name: "SOS", href: "/sos", icon: AlertTriangle },
  { name: "Jobs Management", href: "/jobs", icon: Briefcase },
  { name: "Earning", href: "/earning", icon: Euro },
  { name: "Messages", href: "/chat", icon: MessageSquare },
  { name: "Category", href: "/category", icon: Grid3X3 },
  { name: "Commission Setup", href: "/commission", icon: Percent },
  { name: "Reports", href: "/reports", icon: Flag },
  { name: "Cancelled Bookings", href: "/cancelled-bookings", icon: XCircle },
  { name: "Feedback", href: "/feedback", icon: Star },
  { name: "Profile Settings", href: "/settings", icon: Settings },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const userInfo = useSelector((state: RootState) => state.auth.userInfo);
  const imageUrl = getImageUrl(userInfo?.profileImage);
  const router = useRouter();
  const dispatch = useDispatch();
  const cookies = new Cookies();
  const toggleExpanded = (name: string) => {
    setExpandedItems((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name],
    );
  };

  const handleLogout = () => {
    const toastId = toast.loading("Signing out...");

    try {
      // Remove the cookie
      cookies.remove("veiligr_dashboard_accessToken", { path: "/" });

      dispatch(clearAuth());

      // Redirect to login
      router.push("/sign-in");

      toast.success("Signed out successfully!", {
        id: toastId,
        duration: 2000,
      });
    } catch (error) {
      console.error("Signout Error:", error);
      toast.error("Error during signout", { id: toastId, duration: 2000 });
    }
  };


  

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          "fixed left-0 top-0 z-50 h-full w-64 bg-white border-r border-[#E5E5E5] flex flex-col transition-transform duration-300 lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="p-6 cursor-pointer" onClick={() => router.push("/overview")}>
          <h1 className="text-2xl font-bold text-[#060709]">Veiligr</h1>
        </div>

        <nav className="flex-1 overflow-y-auto px-3">
          {menuItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + "/");
            const isExpanded = expandedItems.includes(item.name);
            const Icon = item.icon;

            return (
              <div key={item.name}>
                {item.submenu ? (
                  <>
                    <button
                      onClick={() => toggleExpanded(item.name)}
                      className={cn(
                        "w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                        isActive
                          ? "bg-[#EFEFEF] text-[#060709]"
                          : "text-[#060709] hover:bg-[#EFEFEF]",
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="h-5 w-5" />
                        {item.name}
                      </div>
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform",
                          isExpanded && "rotate-180",
                        )}
                      />
                    </button>
                    {isExpanded && (
                      <div className="ml-8 mt-1 space-y-1">
                        {item.submenu.map((subItem) => (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            onClick={onClose}
                            className={cn(
                              "block px-3 py-2 rounded-md text-sm transition-colors",
                              pathname === subItem.href
                                ? "text-[#060709] font-medium"
                                : "text-[#6B7280] hover:text-[#060709]",
                            )}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                      isActive
                        ? "bg-[#EFEFEF] text-[#060709]"
                        : "text-[#060709] hover:bg-[#EFEFEF]",
                    )}
                    style={{ borderRadius: "6px" }}
                  >
                    <Icon className="h-5 w-5" />
                    {item.name}
                  </Link>
                )}
              </div>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#E5E5E5]">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="h-12 w-full justify-between px-2 hover:bg-[#EFEFEF]"
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 border ring-1 ring-gray-200">
                    <AvatarImage src={imageUrl} className="object-cover" />
                    <AvatarFallback className="bg-white text-black">
                      {userInfo?.fullName?.slice(0, 2) || "A"}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex flex-col leading-none">
                    <p className="text-sm font-semibold text-[#060709]">
                      Admin
                    </p>
                    <p className="text-xs text-[#6B7280] truncate max-w-[120px]">
                      {userInfo?.email || "admin@example.com"}
                    </p>
                  </div>
                </div>

                <ChevronUp className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              sideOffset={8}
              className="w-[var(--radix-dropdown-menu-trigger-width)]"
            >
              <DropdownMenuItem variant="destructive" onClick={handleLogout}>
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>
    </>
  );
}
