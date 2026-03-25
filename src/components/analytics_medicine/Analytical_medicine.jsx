"use client";

import React, { useEffect, useState } from "react";
import { databases } from "@/lib/appwrite";
import { Query } from "appwrite";

import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, LineChart, Line
} from "recharts";

const getExpiryStatus = (date) => {
  const today = new Date();
  const exp = new Date(date);
  const diffDays = (exp - today) / (1000 * 60 * 60 * 24);

  if (diffDays < 0) return "expired";
  if (diffDays <= 7) return "warning";
  return "safe";
};

export default function AnalyticalMedicine() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const res = await databases.listDocuments(
        process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,
        process.env.NEXT_PUBLIC_APPWRITE_SHOP_COLLECTION_ID,
        [Query.orderDesc("$createdAt")]
      );
      setProducts(res.documents);
    };
    fetch();
  }, []);

  const total = products.length;
  const expired = products.filter(p => getExpiryStatus(p.exp_date) === "expired").length;
  const expiring = products.filter(p => getExpiryStatus(p.exp_date) === "warning").length;
  const safe = total - expired - expiring;

  const chartData = [
    { name: "Safe", value: safe },
    { name: "Expiring", value: expiring },
    { name: "Expired", value: expired },
  ];

  const lineData = products.map((p, i) => ({
    name: `P${i + 1}`,
    price: Number(p.price)
  }));

  return (
    <div className="text-white space-y-8">

      <h2 className="text-3xl font-bold">📊 Analytics Dashboard</h2>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <Stat title="Total" value={total} />
        <Stat title="Safe" value={safe} />
        <Stat title="Expiring" value={expiring} />
        <Stat title="Expired" value={expired} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <ChartCard title="Distribution">
          <ResponsiveContainer height={220}>
            <PieChart>
              <Pie data={chartData} dataKey="value">
                <Cell fill="#22c55e" />
                <Cell fill="#facc15" />
                <Cell fill="#ef4444" />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Expiry Overview">
          <ResponsiveContainer height={220}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" stroke="#aaa" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Price Trend">
          <ResponsiveContainer height={220}>
            <LineChart data={lineData}>
              <XAxis dataKey="name" stroke="#aaa" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="price" stroke="#8b5cf6" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

      </div>
    </div>
  );
}

function Stat({ title, value }) {
  return (
    <div className="p-5 bg-white/5 rounded-xl">
      <p>{title}</p>
      <h3 className="text-2xl">{value}</h3>
    </div>
  );
}

function ChartCard({ title, children }) {
  return (
    <div className="bg-white/5 p-4 rounded-xl">
      <p>{title}</p>
      {children}
    </div>
  );
}