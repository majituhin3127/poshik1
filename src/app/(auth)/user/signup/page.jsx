"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ID } from "appwrite";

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
import { ShineBorder } from "@/components/ui/shine-border";

import { account, databases } from "@/lib/appwrite";

const registerSchema = z.object({
  role: z.enum(["OWNER", "DOCTOR", "SHOP", "ADMIN"]),
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function SignupPage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    const { email, password, name, role } = data;

    try {
      // 1️⃣ Create user in Appwrite Auth
      const user = await account.create(
        ID.unique(),
        email,
        password,
        name
        
      );

      // 2️⃣ Store extra data in database
  await databases.createDocument(
  process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,
  process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID,
  ID.unique(),
  {
    // userId: user.$id,
    name: name,
    email: email,
    role: role
  }
);

      alert("Signup successful!");
      router.push("/user/login");

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-black text-white">
      <div className="flex items-center justify-center p-8">
        <Card className="w-full max-w-md bg-zinc-900 border-zinc-800 shadow-2xl backdrop-blur-xl">
          <ShineBorder shineColor={["#A07CFE", "#FE8FB5", "#FFBE7B"]} />

          <CardHeader>
            <CardTitle className="text-3xl font-bold text-zinc-400">
              Create Account
            </CardTitle>
            <CardDescription className="text-zinc-400">
              Join the POSHIK community
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

              <div>
                <Label>Role</Label>
                <select
                  {...register("role")}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-md p-2 text-white"
                >
                  <option value="OWNER">Pet Owner</option>
                  <option value="DOCTOR">Pet Doctor</option>
                  <option value="SHOP">Pet Shop</option>
                  <option value="ADMIN">Admin</option>
                </select>

                {errors.role && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.role.message}
                  </p>
                )}
              </div>

              <div>
                <Label>Name</Label>
                <Input
                  {...register("name")}
                  className="bg-zinc-800 border-zinc-700"
                />
              </div>

              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  {...register("email")}
                  className="bg-zinc-800 border-zinc-700"
                />
              </div>

              <div>
                <Label>Password</Label>
                <Input
                  type="password"
                  {...register("password")}
                  className="bg-zinc-800 border-zinc-700"
                />
              </div>

              <Button type="submit" className="w-full bg-blue-600">
                Sign Up
              </Button>

              <Button
                type="button"
                variant="ghost"
                className="w-full text-zinc-400"
                onClick={() => router.push("/user/login")}
              >
                Already registered? Login
              </Button>

            </form>
          </CardContent>
        </Card>
      </div>

      <div className="hidden md:flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-zinc-900 via-black to-zinc-800">
        <h1 className="absolute top-14 z-20 text-6xl font-extrabold tracking-widest
          bg-gradient-to-b from-white via-zinc-300 to-zinc-500
          bg-clip-text text-transparent">
          POSHIK
        </h1>
        <Globe className="top-10 scale-75" />
      </div>
    </div>
  );
}