"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { CategoryCards } from "@/components/dashboard/category-cards"

export default function CategoryPage() {
  return (
    <DashboardLayout title="Category">
      <div className="space-y-4">
        <CategoryCards />
      </div>
    </DashboardLayout>
  )
}
 