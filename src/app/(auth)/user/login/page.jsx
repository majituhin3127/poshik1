"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Globe } from "@/components/ui/globe";
import { BorderBeam } from "@/components/ui/border-beam";


import { account, databases } from "@/lib/appwrite";
import { Query } from "appwrite";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function LoginPage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data) => {
  const { email, password } = data;

  try {

    // 1️⃣ Create login session
    const session = await account.createEmailPasswordSession(email, password);

    if (!session) {
      alert("Login failed");
      return;
    }

    // 2️⃣ Get logged user
    const user = await account.get();

    // 3️⃣ Get profile from database
    const response = await databases.listDocuments(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,
      process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID,
      [Query.equal("email", email)]
    );

    const profile = response.documents[0];

    if (!profile) {
      alert("Profile not found");
      return;
    }

    // 4️⃣ Role redirect
    switch (profile.role) {
      case "OWNER":
        router.push("/dashboard_user");
        break;

      case "DOCTOR":
        router.push("/dashboard_doctor");
        break;

      case "SHOP":
        router.push("/dashboard_shop");
        break;

      case "ADMIN":
        router.push("/dashboard_admin");
        break;

      default:
        router.push("/");
    }

  } catch (error) {
    console.error(error);
    alert(error.message);
  }
};
  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-black text-white">

      {/* LEFT SIDE */}
      <div className="flex items-center justify-center p-8">
        <Card className="w-full max-w-md bg-zinc-900 border-zinc-800 shadow-2xl backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-zinc-400">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-zinc-400">
              Login to continue to POSHIK
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  {...register("email")}
                  className="bg-zinc-800 border-zinc-700"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <Label>Password</Label>
                <Input
                  type="password"
                  {...register("password")}
                  className="bg-zinc-800 border-zinc-700"
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <Button type="submit" className="w-full bg-purple-600">
                Login
              </Button>

              <Button
                type="button"
                variant="ghost"
                className="w-full text-zinc-400"
                onClick={() => router.push("/user/signup")}
              >
                Don’t have an account? Sign Up
              </Button>

            </form>
          </CardContent>

          <BorderBeam duration={8} size={100} />
        </Card>
      </div>

      {/* RIGHT SIDE */}
      <div className="hidden md:flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-zinc-900 via-black to-zinc-800">
        <h1 className="absolute top-14 z-20 text-6xl font-extrabold tracking-widest
          bg-gradient-to-b from-white via-zinc-300 to-zinc-500
          bg-clip-text text-transparent">
          POSHIK
        </h1>

        <Globe className="top-10 scale-75" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_200%,rgba(0,0,0,0.4),transparent)]" />
      </div>
    </div>
  );
}