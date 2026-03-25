"use client";

import React, { useState, useEffect } from "react";
import { databases } from "@/lib/appwrite";
import { ID } from "appwrite";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BorderBeam } from "../ui/border-beam";

export default function AddProductDrawer({
  open,
  setOpen,
  refreshProducts,
  editData,
}) {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    product_name: "",
    quantity: "",
    exp_date: "",
    price: "",
    shop_name: "",
  });

  useEffect(() => {
    if (editData) {
      setFormData({
        product_name: editData.product_name || "",
        quantity: editData.quantity || "",
        exp_date: editData.exp_date || "",
        price: editData.price || "",
        shop_name: editData.shop_name || "",
      });
    } else {
      setFormData({
        product_name: "",
        quantity: "",
        exp_date: "",
        price: "",
        shop_name: "",
      });
    }
  }, [editData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      const payload = { ...formData };

      if (editData) {
        await databases.updateDocument(
          process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,
          process.env.NEXT_PUBLIC_APPWRITE_SHOP_COLLECTION_ID,
          editData.$id,
          payload
        );
      } else {
        await databases.createDocument(
          process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,
          process.env.NEXT_PUBLIC_APPWRITE_SHOP_COLLECTION_ID,
          ID.unique(),
          payload
        );
      }

      setOpen(false);
      refreshProducts?.();
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Overlay */}
      <div
        className="flex-1 bg-black/60 backdrop-blur-sm"
        onClick={() => setOpen(false)}
      />

      {/* Drawer */}
      <div className="w-[380px] bg-gradient-to-b from-black via-zinc-900 to-black p-6 shadow-2xl border-l border-white/10">
        
        {/* Header */}
        <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
          {editData ? "✏️ Edit Product" : "✨ Add Product"}
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Input Group */}
          {[
            { label: "Product Name", name: "product_name" },
            { label: "Quantity", name: "quantity", type: "number" },
            { label: "Expiry Date", name: "exp_date", type: "date" },
            { label: "Price", name: "price" },
            { label: "Shop Name", name: "shop_name" },
          ].map((field) => (
            <div key={field.name} className="space-y-1">
              <Label className="text-gray-300 text-sm">
                {field.label}
              </Label>

              <Input
                type={field.type || "text"}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                required
                className="bg-zinc-900 text-white border border-zinc-700 
                focus:border-white focus:ring-1 focus:ring-white 
                transition-all duration-200"
              />
            </div>
          ))}

          {/* Fancy Glow */}
          <BorderBeam duration={6} size={120} />

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 text-white font-semibold 
            hover:bg-purple-700 transition-all duration-200 
            shadow-lg hover:shadow-xl"
          >
            {loading
              ? editData
                ? "Updating..."
                : "Adding..."
              : editData
                ? "Update Product"
                : "Add Product"}
          </Button>

          <BorderBeam duration={6} size={120} />
        </form>
      </div>
    </div>
  );
}