"use client";

import React, { useEffect, useState, useMemo } from "react";
import { databases } from "@/lib/appwrite";
import { Query } from "appwrite";
import { Button } from "@/components/ui/button";
import AddProductDrawer from "../shop_add_product/AddProductDrawer";

// 📅 Expiry Logic
const getExpiryStatus = (date) => {
  const today = new Date();
  const exp = new Date(date);
  const diffDays = (exp - today) / (1000 * 60 * 60 * 24);

  if (diffDays < 0) return "expired";
  if (diffDays <= 7) return "warning";
  return "safe";
};

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [openDrawer, setOpenDrawer] = useState(false);
  const [editData, setEditData] = useState(null);

  const fetchProducts = async () => {
    const res = await databases.listDocuments(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,
      process.env.NEXT_PUBLIC_APPWRITE_SHOP_COLLECTION_ID,
      [Query.orderDesc("$createdAt")]
    );
    setProducts(res.documents);
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    await databases.deleteDocument(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,
      process.env.NEXT_PUBLIC_APPWRITE_SHOP_COLLECTION_ID,
      id
    );
    fetchProducts();
  };

  const handleEdit = (product) => {
    setEditData(product);
    setOpenDrawer(true);
  };

  // 🔍 Filter + Search
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const match = p.product_name
        .toLowerCase()
        .includes(search.toLowerCase());

      const status = getExpiryStatus(p.exp_date);

      return filter === "all" ? match : match && status === filter;
    });
  }, [products, search, filter]);

  // 📊 Stats
  const total = products.length;
  const expired = products.filter(
    (p) => getExpiryStatus(p.exp_date) === "expired"
  ).length;

  const expiring = products.filter(
    (p) => getExpiryStatus(p.exp_date) === "warning"
  ).length;

  const safe = total - expired - expiring;

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="h-40 bg-white/10 animate-pulse rounded-xl"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="text-white space-y-8">

      {/* HEADER */}
      <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
        📦 Products Dashboard
      </h2>

      {/* 🔍 SEARCH + FILTER */}
      <div className="flex flex-wrap gap-4">
        <input
          className="px-4 py-2 bg-white/10 rounded-lg border border-white/20"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {["all", "safe", "warning", "expired"].map((f) => (
          <Button
            key={f}
            onClick={() => setFilter(f)}
            className={filter === f ? "bg-indigo-600" : ""}
          >
            {f.toUpperCase()}
          </Button>
        ))}
      </div>

      {/* 📊 STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <Stat title="Total" value={total} />
        <Stat title="Safe" value={safe} />
        <Stat title="Expiring" value={expiring} />
        <Stat title="Expired" value={expired} />
      </div>

      {/* 🔥 TIMELINE */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-6">
        <h3 className="text-lg font-semibold mb-6">
          ⏳ Product Expiry Timeline
        </h3>

        <div className="relative border-l border-white/10 ml-4 space-y-8">

          <TimelineItem
            color="bg-red-500"
            title="Expired Products"
            count={expired}
            description="Products already expired"
          />

          <TimelineItem
            color="bg-yellow-400"
            title="Expiring Soon"
            count={expiring}
            description="Expiring within 7 days"
          />

          <TimelineItem
            color="bg-green-500"
            title="Safe Products"
            count={safe}
            description="Fresh & safe products"
          />

        </div>
      </div>

      {/* 📦 PRODUCTS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((item) => {
          const status = getExpiryStatus(item.exp_date);

          return (
            <div
              key={item.$id}
              className="bg-white/5 p-5 rounded-xl border border-white/10 hover:shadow-xl transition"
            >
              <h3 className="font-semibold">{item.product_name}</h3>

              <p className="text-sm text-gray-300">
                Qty: {item.quantity}
              </p>

              <p
                className={
                  status === "expired"
                    ? "text-red-400"
                    : status === "warning"
                    ? "text-yellow-300"
                    : "text-green-400"
                }
              >
                Expiry: {item.exp_date}
              </p>

              <p>₹ {item.price}</p>

              <div className="flex gap-2 mt-4">
                <Button onClick={() => handleEdit(item)}>
                  Edit
                </Button>

                <Button
                  variant="destructive"
                  onClick={() => handleDelete(item.$id)}
                >
                  Delete
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Drawer */}
      <AddProductDrawer
        open={openDrawer}
        setOpen={setOpenDrawer}
        refreshProducts={fetchProducts}
        editData={editData}
      />
    </div>
  );
}

// 📊 STAT CARD
function Stat({ title, value }) {
  return (
    <div className="p-5 bg-white/5 rounded-xl border border-white/10">
      <p className="text-gray-400">{title}</p>
      <h3 className="text-2xl font-bold">{value}</h3>
    </div>
  );
}

// 🔥 TIMELINE ITEM
function TimelineItem({ color, title, count, description }) {
  return (
    <div className="relative pl-6">

      {/* DOT */}
      <span
        className={`absolute -left-[10px] top-1 w-4 h-4 rounded-full ${color} shadow-lg`}
      />

      {/* CARD */}
      <div className="bg-black/30 border border-white/10 rounded-lg p-4 hover:scale-[1.02] transition">

        <div className="flex justify-between items-center">
          <h4 className="font-semibold">{title}</h4>
          <span className="text-xl font-bold">{count}</span>
        </div>

        <p className="text-sm text-gray-400 mt-1">
          {description}
        </p>

      </div>
    </div>
  );
}