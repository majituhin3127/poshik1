"use client";

import React, { useEffect, useState } from "react";
import { databases } from "@/lib/appwrite";
import { Button } from "@/components/ui/button";
import { AddDoctor } from "../Add_doctor/AddDoctor";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const [openDrawer, setOpenDrawer] = useState(false);
  const [editData, setEditData] = useState(null);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await databases.listDocuments(
        process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,
        process.env.NEXT_PUBLIC_APPWRITE_DOCTOR_COLLECTION_ID
      );
      setDoctors(res.documents);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // IMAGE URL
  const getImage = (id) => {
    if (!id) return "/doctor-placeholder.png";

    return `${process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT}/storage/buckets/${process.env.NEXT_PUBLIC_APPWRITE_IMAGE_BUCKET}/files/${id}/view?project=${process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID}`;
  };

  // DELETE
  const handleDelete = async (id) => {
    await databases.deleteDocument(
      process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,
      process.env.NEXT_PUBLIC_APPWRITE_DOCTOR_COLLECTION_ID,
      id
    );
    fetchDoctors();
  };

  // EDIT
  const handleEdit = (doc) => {
    setEditData(doc);
    setOpenDrawer(true);
  };

  // LOADING UI
  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="h-64 bg-white/10 animate-pulse rounded-xl"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="text-white space-y-10 p-6">

      {/* HEADER */}
      <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
        🧑‍⚕️ Doctors Dashboard
      </h2>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

        {doctors.map((doc) => (
          <DoctorCard
            key={doc.$id}
            doc={doc}
            getImage={getImage}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        ))}

      </div>

      {/* ADD / EDIT MODAL */}
      <AddDoctor
        open={openDrawer}
        setOpen={setOpenDrawer}
        refreshDoctors={fetchDoctors}
        editData={editData}
      />
    </div>
  );
}

/////////////////////////////////////////////////////////
// 🔥 PROFESSIONAL DOCTOR CARD
/////////////////////////////////////////////////////////

function DoctorCard({ doc, getImage, onDelete, onEdit }) {
  return (
    <div className="group relative bg-gradient-to-br from-zinc-900 to-black rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/40 transition-all duration-300 shadow-lg hover:shadow-purple-500/20">

      {/* TOP GRADIENT */}
      <div className="h-20 bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 relative" />

      {/* PROFILE IMAGE */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2">
        <img
          src={getImage(doc.imageId)}
          alt="doctor"
          className="w-20 h-20 rounded-full object-cover border-4 border-black shadow-lg"
        />
      </div>

      {/* CONTENT */}
      <div className="pt-14 pb-5 px-5 text-center space-y-2">

        <h3 className="text-lg font-semibold text-white">
          {doc.NAME}
        </h3>

        <p className="text-sm text-purple-400 font-medium">
          {doc.DEGREE}
        </p>

        <div className="text-xs text-gray-400 space-y-1 mt-3">
          <p>📧 {doc.EMAIL}</p>
          <p>📞 {doc.CONT_NO}</p>
          <p>🧠 {doc.EXP} yrs exp</p>
        </div>
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex gap-2 px-4 pb-4">

        <button
          onClick={() => onEdit(doc)}
          className="flex-1 py-2 rounded-lg bg-white/10 hover:bg-purple-600 transition text-sm font-medium"
        >
          ✏️ Edit
        </button>

        <button
          onClick={() => onDelete(doc.$id)}
          className="flex-1 py-2 rounded-lg bg-red-500/20 hover:bg-red-600 transition text-sm font-medium text-red-400"
        >
          🗑 Delete
        </button>

      </div>

      {/* HOVER EFFECT */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition bg-purple-500/5 pointer-events-none" />

    </div>
  );
}