"use client";

import type React from "react";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  useUserResendVerifyOTPMutation,
  useUserVerifyOTPMutation,
} from "@/redux/api/authApi";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { jwtDecode } from "jwt-decode";
import { toast } from "sonner";
import { clearAuth, setAccessToken } from "@/redux/slices/authSlice";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { cn } from "@/lib/utils";

export function OtpForm() {
  const [otpVarify] = useUserVerifyOTPMutation();
  const [resendOtp] = useUserResendVerifyOTPMutation();
  const dispatch = useDispatch();
  const router = useRouter();
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("admin......@example.com");
  const token = useSelector((state: RootState) => state.auth.accessToken);
  const decodeToken: any = jwtDecode(token as string);
  console.log(decodeToken);

  useEffect(() => {
    setEmail(decodeToken.email);
  }, [token]);

  const handleOTPChange = (value: string) => {
    setOtp(value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const toastId = toast.loading("OTP is Verifying..");

    const otpData = {
      otp: otp,
    };

    try {
      const res = await otpVarify(otpData).unwrap();
      dispatch(clearAuth());
      dispatch(setAccessToken(res?.data));
      toast.success(res?.message || "OTP verify successful", {
        id: toastId,
        duration: 2000,
      });

      router.push("/new-password");
    } catch (error: any) {
      toast.error(
        error?.data?.message ||
          error?.error ||
          "An error occurred during Login",
        {
          id: toastId,
          duration: 2000,
        },
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    const toastId = toast.loading("OTP is sending..");
    try {
      const res = await resendOtp({}).unwrap();
      toast.success(res?.message || "OTP is send to you Email please check", {
        id: toastId,
        duration: 2000,
      });
    } catch (error: any) {
      toast.error(
        error?.data?.message ||
          error?.error ||
          "An error occurred during resend otp",
        {
          id: toastId,
          duration: 2000,
        },
      );
    }
  };

  return (
    <div className="text-center">
      <div className="w-16 h-16 bg-[#E5E5E5] rounded-full flex items-center justify-center mx-auto mb-6">
        <Mail className="h-8 w-8 text-[#060709]" />
      </div>

      <h1 className="text-2xl font-bold text-[#060709] mb-2">
        Check your email
      </h1>
      <p className="text-[#6B7280] mb-1">We sent a password reset link to</p>
      <p className="text-[#060709] font-semibold mb-8">{email}</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex justify-center gap-3">
          <InputOTP
            value={otp}
            maxLength={6}
            onChange={(e) => handleOTPChange(e)}
          >
            <InputOTPGroup
              className={cn(
                " text-center text-xl font-semibold  border-[#140202] rounded-lg",
              )}
            >
              <InputOTPSlot
                className="w-12 h-12 text-xl font-semibold text-center border border-[#140202]   focus:border-blue-700"
                index={0}
              />
              <InputOTPSlot
                className="w-12 h-12 text-xl font-semibold text-center border-r border-[#140202]   focus:border-blue-700"
                index={1}
              />
              <InputOTPSlot
                className="w-12 h-12 text-xl font-semibold text-center border-r border-[#140202]  focus:border-blue-700"
                index={2}
              />
              <InputOTPSlot
                className="w-12 h-12 text-xl font-semibold text-center border-r border-[#140202]   focus:border-blue-700"
                index={3}
              />
              <InputOTPSlot
                className="w-12 h-12 text-xl font-semibold text-center border-r border-[#140202]  focus:border-blue-700"
                index={4}
              />
              <InputOTPSlot
                className="w-12 h-12 text-xl font-semibold text-center border-r border-[#140202]   focus:border-blue-700"
                index={5}
              />
            </InputOTPGroup>
          </InputOTP>
        </div>

        <Button
          type="submit"
          disabled={isLoading || otp.length !== 6}
          className="w-full h-12 bg-[#0C0C0C] text-white rounded-lg font-semibold hover:bg-[#0C0C0C]/90"
        >
          {isLoading ? "Verifying..." : "Verify OTP"}
        </Button>
      </form>

      <p className="mt-4 text-[#6B7280]">
        Didn't receive the code?{" "}
        <button
          onClick={handleResend}
          className="text-[#060709] font-semibold underline cursor-pointer"
        >
          Resend
        </button>
      </p>
    </div>
  );
}
