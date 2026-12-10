"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { MessagesChat } from "@/components/dashboard/messages-chat"

export default function MessagesPage() {
  return (
    <DashboardLayout title="Messages">
      <MessagesChat />
    </DashboardLayout>
  )
}
