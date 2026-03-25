"use client";

import * as React from "react";
import { ID } from "appwrite";
import { databases, bucket } from "@/lib/appwrite";

export function AddDoctor({ open, setOpen, refreshDoctors, editData }) {
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    con_no: "",
    degree: "",
    exp: "",
  });

  const [image, setImage] = React.useState(null);
  const [preview, setPreview] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  // PREFILL
  React.useEffect(() => {
    if (editData) {
      setForm({
        name: editData.NAME || "",
        email: editData.EMAIL || "",
        con_no: editData.CONT_NO || "",
        degree: editData.DEGREE || "",
        exp: editData.EXP || "",
      });

      if (editData.imageId) {
        setPreview(
          `${process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT}/storage/buckets/${process.env.NEXT_PUBLIC_APPWRITE_IMAGE_BUCKET}/files/${editData.imageId}/view?project=${process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID}`
        );
      }
    } else {
      setForm({
        name: "",
        email: "",
        con_no: "",
        degree: "",
        exp: "",
      });
      setImage(null);
      setPreview(null);
    }
  }, [editData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (file) => {
    setImage(file);
    if (file) setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let imageId = editData?.imageId || "";

      if (image) {
        const upload = await bucket.createFile(
          process.env.NEXT_PUBLIC_APPWRITE_IMAGE_BUCKET,
          ID.unique(),
          image
        );
        imageId = upload.$id;
      }

      const payload = {
        NAME: form.name,
        EMAIL: form.email,
        CONT_NO: form.con_no,
        DEGREE: form.degree,
        EXP: form.exp,
        imageId,
      };

      if (editData) {
        await databases.updateDocument(
          process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,
          process.env.NEXT_PUBLIC_APPWRITE_DOCTOR_COLLECTION_ID,
          editData.$id,
          payload
        );
      } else {
        await databases.createDocument(
          process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID,
          process.env.NEXT_PUBLIC_APPWRITE_DOCTOR_COLLECTION_ID,
          ID.unique(),
          payload
        );
      }

      setOpen(false);
      refreshDoctors?.();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">

      {/* BACKDROP */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={() => setOpen(false)}
      />

      {/* MODAL */}
      <div className="relative w-[480px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl">

        {/* HEADER */}
        <div className="flex items-center gap-4 mb-4">

          <div className="relative group">
            <img
              src={preview || "/doctor-placeholder.png"}
              className="w-16 h-16 rounded-full object-cover border-2 border-purple-500"
            />

            <label className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-full opacity-0 group-hover:opacity-100 cursor-pointer text-xs">
              Upload
              <input
                hidden
                type="file"
                accept="image/*"
                onChange={(e) =>
                  handleImageChange(e.target.files?.[0] || null)
                }
              />
            </label>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              {editData ? "Edit Doctor" : "Add Doctor"}
            </h2>
            <p className="text-xs text-gray-400">
              Quick doctor entry
            </p>
          </div>

        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-3">

          {/* GRID FORM */}
          <div className="grid grid-cols-2 gap-3">

            {[
              { label: "Name", name: "name" },
              { label: "Email", name: "email" },
              { label: "Contact", name: "con_no" },
              { label: "Degree", name: "degree" },
              { label: "Experience", name: "exp" },
            ].map((field) => (
              <div key={field.name} className="space-y-1">
                <label className="text-xs text-gray-400">
                  {field.label}
                </label>

                <input
                  name={field.name}
                  value={form[field.name]}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 text-sm rounded-lg bg-white/5 border border-white/10 text-white 
                  focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
                />
              </div>
            ))}

          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 mt-2 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 
            hover:opacity-90 transition text-sm font-semibold"
          >
            {loading
              ? editData
                ? "Updating..."
                : "Saving..."
              : editData
                ? "Update Doctor"
                : "Add Doctor"}
          </button>

        </form>

      </div>
    </div>
  );
}