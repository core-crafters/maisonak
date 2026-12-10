"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { ProfileSettings } from "@/components/dashboard/profile-settings"

export default function SettingsPage() {
  return (
    <DashboardLayout title="Profile Settings">
      <ProfileSettings />
    </DashboardLayout>
  )
}
