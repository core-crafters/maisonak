"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, Lock, EyeOff, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { setAuth } from "@/lib/auth";
import Link from "next/link";
import { toast } from "sonner";
import { useUserLoginMutation } from "@/redux/api/authApi";
import { useDispatch } from "react-redux";
import Cookies from "universal-cookie";
import {
  clearAuth,
  setAccessToken,
  setUserInfo,
} from "@/redux/slices/authSlice";

const signInSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  rememberMe: z.boolean().optional(),
});

type SignInFormData = z.infer<typeof signInSchema>;

export function SignInForm() {
  const [userLogin] = useUserLoginMutation();
  const dispatch = useDispatch();
  const cookies = new Cookies();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const onSubmit = async (data: SignInFormData) => {
    setIsLoading(true);
    dispatch(clearAuth());
    const loginData = {
      email: data.email,
      password: data.password,
    };
    const toastId = toast.loading("Logging in...");
    try {
      const res = await userLogin(loginData).unwrap();

      dispatch(setAccessToken(res?.data?.accessToken));
      dispatch(setUserInfo(res?.data?.user));
      cookies.set("veiligr_dashboard_accessToken", res?.data?.accessToken);
      toast.success(res.message || "Login successful", {
        id: toastId,
        duration: 2000,
      });

      if (res?.data?.user?.role !== "admin") {
        return toast.warning("Please use admin Email to login Dashboard", {
          id: toastId,
          duration: 2000,
        });
      }

      router.push("/overview");
      setIsLoading(false);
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
      <h1 className="text-2xl font-bold text-[#060709] mb-2">Welcome back!</h1>
      <p className="text-[#6B7280] mb-8">
        Enter your details and login to your account.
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
            name="rememberMe"
            render={({ field }) => (
              <FormItem className="flex items-center space-x-2">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    className="border-[#060709]"
                  />
                </FormControl>
                <FormLabel className="text-[#060709] font-medium !mt-0 cursor-pointer">
                  Remember me
                </FormLabel>
              </FormItem>
            )}
          />

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-12 bg-[#0C0C0C] text-white rounded-lg font-semibold hover:bg-[#0C0C0C]/90"
          >
            {isLoading ? "Signing in..." : "Sign in"}
          </Button>
        </form>
      </Form>

      <Link
        href="/forgot-password"
        className="block mt-4 text-[#060709] font-medium hover:underline"
      >
        Forgot the password?
      </Link>
    </div>
  );
}
