"use client";

import { useState } from "react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, KeyRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";
import { clearAuth, setAccessToken } from "@/redux/slices/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { useUserForgotPasswordMutation } from "@/redux/api/authApi";
import { RootState } from "@/redux/store";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";


const forgotPasswordSchema = z.object({
  email: z.string().email("Please enter a valid email"),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export function ForgotPasswordForm() {
  const [forgotPassword] = useUserForgotPasswordMutation();
  const router = useRouter();
  const dispatch = useDispatch();
  const token = useSelector((state: RootState) => state.auth.accessToken);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    // setIsLoading(true);
    const toastId = toast.loading("OTP is sending..");
    try {
      const res = await forgotPassword(data).unwrap();

      dispatch(clearAuth());
      dispatch(setAccessToken(res?.data?.forgetToken));
      toast.success(res?.message || "OTP is send to you Email please check", {
        id: toastId,
        duration: 2000,
      });
      router.push("/otp");
      // setIsLoading(false);
    } catch (error: any) {
      if (error?.data?.message === "otp-exist. Check your email.") {
        if (!token || typeof token !== "string") {
          toast.error("Please wait two minutes and try again.", {
            id: toastId,
            duration: 2000,
          });
          return;
        }

        let decodedToken: any;

        try {
          decodedToken = jwtDecode(token);
        } catch {
          toast.error("Invalid token. Please try again.", {
            id: toastId,
            duration: 2000,
          });
          return;
        }

        if (decodedToken?.email === data.email) {
          toast.success("OTP is sent to your email. Please check.", {
            id: toastId,
            duration: 2000,
          });

          router.push("/otp");
        } else {
          toast.error("Please wait two minutes and try again.", {
            id: toastId,
            duration: 2000,
          });
        }

        return;
      }
      toast.error(
        error?.data?.message ||
          error?.error ||
          "An error occurred during Login",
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
        <KeyRound className="h-8 w-8 text-[#060709]" />
      </div>

      <h1 className="text-2xl font-bold text-[#060709] mb-2">
        Forgot Password?
      </h1>
      <p className="text-[#6B7280] mb-8">
        No Worries, we'll send you reset instruction
      </p>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-4 text-left"
        >
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[#060709] font-semibold">
                  Email
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#6B7280]" />
                    <Input
                      placeholder="Enter Your Mail"
                      className="pl-10 h-12 bg-[#F5F5F5] border-[#E5E5E5] rounded-lg"
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-12 bg-[#0C0C0C] text-white rounded-lg font-semibold hover:bg-[#0C0C0C]/90 cursor-pointer"
          >
            {isLoading ? "Sending..." : "Reset Password"}
          </Button>
        </form>
      </Form>
    </div>
  );
}
