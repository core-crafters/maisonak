// app/ClientLayout.tsx
"use client";

import Providers from "@/redux/lib/Providers";
import { Toaster } from "sonner";
import { Analytics } from "@vercel/analytics/next";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Providers>
      <Toaster richColors position="top-center" />
        {children}
      <Analytics />
    </Providers>
  );
}
