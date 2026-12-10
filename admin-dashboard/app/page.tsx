"use client";

import { RootState } from "@/redux/store";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSelector } from "react-redux";

interface DecodedToken {
  email?: string;
  exp?: number;
}

export default function HomePage() {
  const token = useSelector((state: RootState) => state.auth.accessToken);
  const router = useRouter();

  useEffect(() => {
    // If no token → go to sign in
    if (!token) {
      router.replace("/sign-in");
      return;
    }

    try {
      const decoded: DecodedToken = jwtDecode(token);

      // If token expired → go to sign in
      if (decoded.exp && decoded.exp * 1000 < Date.now()) {
        router.replace("/sign-in");
        return;
      }

      // If email missing → invalid token
      if (!decoded?.email) {
        router.replace("/sign-in");
        return;
      }

      // Everything valid → go to dashboard
      router.replace("/overview");
    } catch (error) {
      console.error("Invalid token:", error);
      router.replace("/sign-in");
    }
  }, [token, router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center space-y-2">
        <div className="inline-block">
          <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center animate-pulse">
            <span className="text-primary-foreground font-bold text-lg">A</span>
          </div>
        </div>
        <p className="text-muted-foreground">Loading Veiligr Dashboard...</p>
      </div>
    </div>
  );
}
