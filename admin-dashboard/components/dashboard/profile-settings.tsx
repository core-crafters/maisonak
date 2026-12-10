"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Lock, Eye, EyeOff, Camera, User } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import {} from // useMyProfileQuery,
// useUpdatePasswordMutation,
// useUpdateProfileMutation,
"@/redux/api/adminApi";
import { getImageUrl } from "@/redux/getBaseUrl";
import { toast } from "sonner";
import { setUserInfo } from "@/redux/slices/authSlice";
import {
  useUserGetProfileQuery,
  useUserPasswordChangeMutation,
  useUserUpdateProfileMutation,
} from "@/redux/api/authApi";

const profileSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phoneNumber: z
    .string()
    .optional()
    .refine(
      (val) => !val || /^[0-9]{10,15}$/.test(val),
      "Please enter a valid phone number",
    ),
});

const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type ProfileFormValues = z.infer<typeof profileSchema>;
type PasswordFormValues = z.infer<typeof passwordSchema>;

function getPasswordStrength(password: string): {
  strength: number;
  label: string;
  color: string;
} {
  let strength = 0;
  if (password.length >= 8) strength++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[^a-zA-Z0-9]/.test(password)) strength++;

  if (strength <= 1)
    return { strength: 25, label: "Weak", color: "bg-red-500" };
  if (strength === 2)
    return { strength: 50, label: "Fair", color: "bg-orange-500" };
  if (strength === 3)
    return { strength: 75, label: "Good", color: "bg-yellow-500" };
  return { strength: 100, label: "Strong", color: "bg-green-500" };
}

export function ProfileSettings() {
  const [updatePassword] = useUserPasswordChangeMutation();
  const [showCurrentPassword, setShowCurrentPassword] = React.useState(false);
  const [showNewPassword, setShowNewPassword] = React.useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = React.useState(false);
  const userInfo = useSelector((state: RootState) => state.auth.userInfo);
  const [updateProfile] = useUserUpdateProfileMutation();
  const { data, isLoading, isError } = useUserGetProfileQuery({});
  const dispatch = useDispatch();

  const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
  const [preview, setPreview] = React.useState<string | null>(
    getImageUrl(userInfo?.profileImage || data?.data?.profileImage),
  );

  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phoneNumber: "",
    },
  });
  React.useEffect(() => {
    if (userInfo || data?.data?.attributes) {
      profileForm.reset({
        fullName: userInfo.fullName || data?.data?.fullName || "",
        email: userInfo.email || data?.data?.email || "",
        phoneNumber:
          userInfo.phone?.toString() || data?.data?.phone?.toString() || "",
      });
      setPreview(
        getImageUrl(userInfo?.profileImage || data?.data?.profileImage),
      );
    }
  }, [userInfo, profileForm.reset, data?.data?.attributes]);

  const passwordForm = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });



  const newPassword = passwordForm.watch("newPassword");
  const passwordStrength = getPasswordStrength(newPassword || "");

  const onProfileSubmit = async (profileData: ProfileFormValues) => {
    console.log("Profile updated:", profileData);
    const toastId = toast.loading("Profile is updating...");

    let userData = {
      fullName: profileData.fullName,
      phone: profileData.phoneNumber,
    };

    try {
      const formData = new FormData();
      formData.append("data", JSON.stringify(userData));

      if (selectedFile) {
        formData.append("image", selectedFile);
      }

      const res = await updateProfile(formData).unwrap();

   console.log(res?.data);
   

      dispatch(setUserInfo(res?.data));

      toast.success("Profile updated successfully", {
        id: toastId,
        duration: 2000,
      });
    } catch (error) {
      toast.error("There is a problem, please try later", {
        id: toastId,
        duration: 2000,
      });
    } finally {
      setSelectedFile(null);
      setPreview(null);
    }
  };

  const onPasswordSubmit = async (data: PasswordFormValues) => {
    console.log("Password updated:", data);

    const toastId = toast.loading("Password is updateing...");
    console.log(data);

    const passwordData = {
      oldPassword: data.currentPassword,
      newPassword: data.newPassword,
    };

    try {
      const res = await updatePassword(passwordData).unwrap();
      console.log(res?.message);
      const successMessage = res?.message || "Password updated successfully";
      toast.success(successMessage, {
        id: toastId,
        duration: 2000,
      });

      passwordForm.reset();
    } catch (error) {
      const errorMessage =
        error?.data?.message || "Something went wrong, please try again";
      toast.error(errorMessage, {
        id: toastId,
        duration: 2000,
      });
    }
  };
  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-xl font-semibold">Profile Settings</h1>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-card">
          <TabsTrigger value="profile">Edit Profile</TabsTrigger>
          <TabsTrigger value="password">Change Password</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-6">
          <Form {...profileForm}>
            <form
              onSubmit={profileForm.handleSubmit(onProfileSubmit)}
              className="space-y-6"
            >
              <div className="flex justify-center">
                <div className="relative">
                  <Avatar className="h-20 w-20 border-4 border-border">
                    {preview ? (
                      <img
                        src={preview}
                        alt="preview"
                        className="h-full w-full object-cover rounded-full"
                      />
                    ) : (
                      <AvatarFallback className="text-secondary-text">
                        <User size={48} />
                      </AvatarFallback>
                    )}
                  </Avatar>
                  <div>
                    <button
                      type="button"
                      className="absolute bottom-0 right-0 p-2 rounded-full bg-card border border-border hover:bg-accent"
                      onClick={() =>
                        document.getElementById("profile-image")?.click()
                      }
                    >
                      <Camera className="h-4 w-4" />
                    </button>
                    <input
                      id="profile-image"
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          setSelectedFile(file);
                          setPreview(URL.createObjectURL(file));
                        }
                      }}
                    />
                  </div>
                </div>
              </div>

              <FormField
                control={profileForm.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your name"
                        className="bg-card border-border h-12 rounded-lg"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={profileForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl className="">
                      <Input
                        disabled
                        placeholder="Enter your email"
                        className="bg-card border-border h-12 rounded-lg "
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={profileForm.control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your phone number"
                        className="bg-card border-border h-12 rounded-lg"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="w-full h-12 rounded-lg bg-foreground text-background hover:bg-foreground/90"
              >
                Save Changes
              </Button>
            </form>
          </Form>
        </TabsContent>

        <TabsContent value="password" className="mt-6">
          <Form {...passwordForm}>
            <form
              onSubmit={passwordForm.handleSubmit(onPasswordSubmit)}
              className="space-y-6"
            >
              <FormField
                control={passwordForm.control}
                name="currentPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                          type={showCurrentPassword ? "text" : "password"}
                          placeholder="Enter current password"
                          className="pl-10 pr-10 bg-card border-border h-12 rounded-lg"
                          {...field}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowCurrentPassword(!showCurrentPassword)
                          }
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showCurrentPassword ? (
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
                control={passwordForm.control}
                name="newPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>New Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                          type={showNewPassword ? "text" : "password"}
                          placeholder="Enter new password"
                          className="pl-10 pr-10 bg-card border-border h-12 rounded-lg"
                          {...field}
                        />
                        <button
                          type="button"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                          {showNewPassword ? (
                            <Eye className="h-5 w-5" />
                          ) : (
                            <EyeOff className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                    </FormControl>
                    {newPassword && (
                      <div className="mt-2 space-y-1">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">
                            Password strength
                          </span>
                          <span
                            className={
                              passwordStrength.strength === 100
                                ? "text-green-500"
                                : "text-muted-foreground"
                            }
                          >
                            {passwordStrength.label}
                          </span>
                        </div>
                        <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all duration-300 ${passwordStrength.color}`}
                            style={{ width: `${passwordStrength.strength}%` }}
                          />
                        </div>
                      </div>
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={passwordForm.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirm Password</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="Confirm new password"
                          className="pl-10 pr-10 bg-card border-border h-12 rounded-lg"
                          {...field}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                          }
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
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
                className="w-full h-12 rounded-lg bg-foreground text-background hover:bg-foreground/90"
              >
                Update Password
              </Button>
            </form>
          </Form>
        </TabsContent>
      </Tabs>
    </div>
  );
}
