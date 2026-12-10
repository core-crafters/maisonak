"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Lock, EyeOff, Eye, KeyRound } from "lucide-react";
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
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { useUserResetPasswordMutation } from "@/redux/api/authApi";
import {
  clearAuth,
  setAccessToken,
  setUserInfo,
} from "@/redux/slices/authSlice";
import Cookies from "universal-cookie";

const newPasswordSchema = z
  .object({
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type NewPasswordFormData = z.infer<typeof newPasswordSchema>;

export function NewPasswordForm() {
  const [resetPassword] = useUserResetPasswordMutation();
  const dispatch = useDispatch();
  const cookies = new Cookies();

  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<NewPasswordFormData>({
    resolver: zodResolver(newPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: NewPasswordFormData) => {
    setIsLoading(true);
    console.log(data);
    const password = {
      newPassword: data.password,
      confirmPassword: data.confirmPassword,
    };
    const toastId = toast.loading("Password is reseting..");
    try {
      const res = await resetPassword(password).unwrap();

      dispatch(clearAuth());
      dispatch(setAccessToken(res?.data?.accessToken));
      dispatch(setUserInfo(res?.data?.user));
      cookies.set("veiligr_dashboard_accessToken", res?.data?.accessToken);
      toast.success(res?.message || "Password successfully reset", {
        id: toastId,
        duration: 2000,
      });

      router.push("/overview");

      // setIsLoading(false);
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

  return (
    <div className="text-center">
      <div className="w-16 h-16 bg-[#E5E5E5] rounded-full flex items-center justify-center mx-auto mb-6">
        <KeyRound className="h-8 w-8 text-[#060709]" />
      </div>

      <h1 className="text-2xl font-bold text-[#060709] mb-2">
        Create new password
      </h1>
      <p className="text-[#6B7280] mb-8">
        Your new password must be different to
        <br />
        previously used passwords.
      </p>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-4 text-left"
        >
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[#060709] font-semibold">
                  Password
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#6B7280]" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter Your Password"
                      className="pl-10 pr-10 h-12 bg-[#F5F5F5] border-[#E5E5E5] rounded-lg"
                      {...field}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280]"
                    >
                      {showPassword ? (
                        <Eye className="h-5 w-5" />
                      ) : (
                        <EyeOff className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[#060709] font-semibold">
                  Confirm Password
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[#6B7280]" />
                    <Input
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Enter Your Password"
                      className="pl-10 pr-10 h-12 bg-[#F5F5F5] border-[#E5E5E5] rounded-lg"
                      {...field}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280]"
                    >
                      {showConfirmPassword ? (
                        <Eye className="h-5 w-5" />
                      ) : (
                        <EyeOff className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-12 bg-[#0C0C0C] text-white rounded-lg font-semibold hover:bg-[#0C0C0C]/90"
          >
            {isLoading ? "Creating..." : "Continue"}
          </Button>
        </form>
      </Form>
    </div>
  );
}
