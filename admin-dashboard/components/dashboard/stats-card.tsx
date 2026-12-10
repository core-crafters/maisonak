import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface StatsCardProps {
  title: string
  value: string
  icon: LucideIcon
  className?: string
}

export function StatsCard({ title, value, icon: Icon, className }: StatsCardProps) {
  return (
    <div
      className={cn(
        "bg-[#F5F5F5] border border-[#E5E5E5] p-4 lg:p-6 flex items-center justify-between",
        className
      )}
      style={{ borderRadius: "12px" }}
    >
      <div>
        <p className="text-sm text-[#6B7280] font-medium">{title}</p>
        <p className="text-2xl lg:text-3xl font-bold text-[#060709] mt-1">
          {value}
        </p>
      </div>
      <Icon className="h-6 w-6 lg:h-8 lg:w-8 text-[#060709]" />
    </div>
  );
}
