"use client";

import type React from "react";

import { useState } from "react";
import { Shield, Home, User, Building2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { BulidingShild, CalenderShild, Police, ShildHome } from "../icons/Icon";

interface Category {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  enabled: boolean;
}

const initialCategories: Category[] = [
  {
    id: "1",
    name: "Event Security",
    description: "On-site safety for your events",
    icon: <CalenderShild />,
    enabled: true,
  },
  {
    id: "2",
    name: "Home Security",
    description: "Protect your home 24/7",
    icon: <ShildHome />,
    enabled: true,
  },
  {
    id: "3",
    name: "Personal Escort",
    description: "Personal protection services",
    icon: <Police />,
    enabled: true,
  },
  {
    id: "4",
    name: "Business Security",
    description: "Secure your business premises",
    icon: <BulidingShild />,
    enabled: true,
  },
];

export function CategoryCards() {
  const [categories, setCategories] = useState(initialCategories);

  const toggleCategory = (id: string) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === id ? { ...cat, enabled: !cat.enabled } : cat
      )
    );
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {categories.map((category) => (
        <div
          key={category.id}
          className="bg-white rounded-xl border border-[#E5E5E5] p-5 flex items-start justify-between"
          style={{ borderRadius: "12px" }}
        >
          <div className="flex flex-col gap-2">
            <div className="p-2 rounded-full bg-[#F5F5F5] w-fit">
              {category.icon}
            </div>
            <h3 className="font-extrabold text-base text-[#060709] ">
              {category.name}
            </h3>
            <p className="text-xs font-bold text-[#6B7280]">
              {category.description}
            </p>
          </div>
          <Switch
            checked={category.enabled}
            onCheckedChange={() => toggleCategory(category.id)}
            className="data-[state=checked]:bg-[#060709]"
          />
        </div>
      ))}
    </div>
  );
}
