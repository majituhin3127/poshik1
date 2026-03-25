// src/components/home/Home.jsx

"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PawPrint, ShieldCheck, ShoppingCart, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const handleRedirect = () => {
    router.push("/user/signup");
  };
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      
      {/* HERO SECTION */}
      <section className="container mx-auto px-6 py-24 text-center">
        <Badge className="mb-6 bg-orange-100 text-orange-600">
          🐾 Pet Social Media & Services Platform
        </Badge>

        <h1 className="text-5xl font-bold tracking-tight mb-6">
          পোষিক (POSHIK)
        </h1>

        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          The ultimate digital community for pet owners, veterinarians, and pet shops.
          Discover pets nearby, book vet appointments, shop products, and connect — all in one place.
        </p>

        <div className="flex justify-center gap-4">
          <Button size="lg" className="rounded-2xl" onClick={handleRedirect}>
            Get Started
          </Button>
          <Button size="lg" variant="outline" className="rounded-2xl">
            Learn More
          </Button>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="container mx-auto px-6 py-20">
        <h2 className="text-3xl font-semibold text-center mb-16">
          Platform Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <Card className="rounded-2xl shadow-lg hover:shadow-xl transition">
            <CardContent className="p-8 text-center">
              <PawPrint className="mx-auto mb-4 text-orange-500" size={40} />
              <h3 className="text-xl font-semibold mb-2">
                Pet Profiles
              </h3>
              <p className="text-muted-foreground">
                Manage multiple pets, vaccination history, photos, and privacy settings.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-lg hover:shadow-xl transition">
            <CardContent className="p-8 text-center">
              <MapPin className="mx-auto mb-4 text-orange-500" size={40} />
              <h3 className="text-xl font-semibold mb-2">
                Pet Discovery Map
              </h3>
              <p className="text-muted-foreground">
                Discover pets nearby using interactive maps with privacy control.
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-lg hover:shadow-xl transition">
            <CardContent className="p-8 text-center">
              <ShoppingCart className="mx-auto mb-4 text-orange-500" size={40} />
              <h3 className="text-xl font-semibold mb-2">
                Pet E-Commerce
              </h3>
              <p className="text-muted-foreground">
                Buy and sell pet products with secure checkout and order tracking.
              </p>
            </CardContent>
          </Card>

        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="bg-orange-50 py-20">
        <div className="container mx-auto text-center px-6">
          <ShieldCheck className="mx-auto text-orange-600 mb-4" size={50} />
          <h2 className="text-3xl font-semibold mb-6">
            Secure & Verified Community
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            POSHIK ensures trust with mandatory KYC verification for pet owners,
            veterinarians, and pet shops. Your safety and authenticity come first.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Join the POSHIK Community Today 🐶🐱
        </h2>
        <Button size="lg" className="rounded-2xl px-10">
          Create Your Account
        </Button>
      </section>

    </div>
  );
}
