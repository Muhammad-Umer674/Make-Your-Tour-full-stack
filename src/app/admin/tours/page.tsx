"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";

type Tour = {
  id: number;
  slug: string;
  name: string;
  category: string;
  destination: string;
  price: number;
  duration: string;
  days: number;
  featured: boolean;
  image: string;
  shortDescription: string;
};

export default function AdminToursPage() {
  const router = useRouter();
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Tour | null>(null);
  const [formData, setFormData] = useState<Partial<Tour>>({});
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetchTours();
  }, []);

  async function fetchTours() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/tours");
      const data = await res.json();
      setTours(data.tours || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  function handleEdit(tour: Tour) {
    setEditing(tour);
    setFormData(tour);
    setStatus("");
  }

  function handleNew() {
    setEditing(null);
    setFormData({ featured: false, days: 3, price: 0 });
    setStatus("");
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("Saving...");
    try {
      const res = await fetch("/api/admin/tours", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, id: editing?.id }),
      });
      const data = await res.json();
      if (data.ok) {
        setStatus("Saved successfully!");
        fetchTours();
        setEditing(null);
      } else {
        setStatus(data.message || "Failed to save.");
      }
    } catch (e) {
      setStatus("Error saving.");
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Are you sure?")) return;
    try {
      await fetch(`/api/admin/tours?id=${id}`, { method: "DELETE" });
      fetchTours();
    } catch (e) {
      console.error(e);
    }
  }

  return (
    <div className="min-h-screen bg-[#f7f4ec] p-6 sm:p-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#c9a45c]">Admin Panel</p>
            <h1 className="font-display text-3xl font-bold text-[#0f3d2e]">Tour Management</h1>
          </div>
          <button onClick={handleNew} className="flex items-center gap-2 rounded-xl bg-[#0f3d2e] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#1a5e3b]">
            <Icon name="sparkles" className="h-4 w-4" /> Add New Tour
          </button>
        </div>

        {editing && (
          <form onSubmit={handleSubmit} className="mb-8 rounded-2xl border border-[#d4e6da] bg-white p-6 shadow-sm">
            <h2 className="mb-4 font-display text-xl font-bold text-[#0f3d2e]">{editing ? "Edit Tour" : "New Tour"}</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <input placeholder="Tour Name" value={formData.name || ""} onChange={e => setFormData({...formData, name: e.target.value})} className="rounded-xl border border-[#d4e6da] px-4 py-2.5 text-sm" required />
              <input placeholder="Slug (e.g. hunza-tour)" value={formData.slug || ""} onChange={e => setFormData({...formData, slug: e.target.value})} className="rounded-xl border border-[#d4e6da] px-4 py-2.5 text-sm" required />
              <input placeholder="Category" value={formData.category || ""} onChange={e => setFormData({...formData, category: e.target.value})} className="rounded-xl border border-[#d4e6da] px-4 py-2.5 text-sm" />
              <input placeholder="Destination" value={formData.destination || ""} onChange={e => setFormData({...formData, destination: e.target.value})} className="rounded-xl border border-[#d4e6da] px-4 py-2.5 text-sm" />
              <input type="number" placeholder="Price" value={formData.price || ""} onChange={e => setFormData({...formData, price: Number(e.target.value)})} className="rounded-xl border border-[#d4e6da] px-4 py-2.5 text-sm" />
              <input placeholder="Duration (e.g. 3 Days)" value={formData.duration || ""} onChange={e => setFormData({...formData, duration: e.target.value})} className="rounded-xl border border-[#d4e6da] px-4 py-2.5 text-sm" />
              <input type="number" placeholder="Days" value={formData.days || ""} onChange={e => setFormData({...formData, days: Number(e.target.value)})} className="rounded-xl border border-[#d4e6da] px-4 py-2.5 text-sm" />
              <input placeholder="Image URL" value={formData.image || ""} onChange={e => setFormData({...formData, image: e.target.value})} className="rounded-xl border border-[#d4e6da] px-4 py-2.5 text-sm" />
              <textarea placeholder="Short Description" value={formData.shortDescription || ""} onChange={e => setFormData({...formData, shortDescription: e.target.value})} className="rounded-xl border border-[#d4e6da] px-4 py-2.5 text-sm sm:col-span-2" rows={3} />
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={formData.featured || false} onChange={e => setFormData({...formData, featured: e.target.checked})} /> Featured Tour
              </label>
            </div>
            <div className="mt-4 flex gap-3">
              <button type="submit" className="rounded-xl bg-[#0f3d2e] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#1a5e3b]">Save Tour</button>
              <button type="button" onClick={() => setEditing(null)} className="rounded-xl border border-[#d4e6da] px-6 py-2.5 text-sm font-bold text-[#0f3d2e] hover:bg-[#f4f8f5]">Cancel</button>
            </div>
            {status && <p className="mt-3 text-sm font-semibold text-[#0f3d2e]">{status}</p>}
          </form>
        )}

        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map(i => <div key={i} className="h-40 animate-pulse rounded-2xl bg-[#e8f0eb]" />)}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tours.map(tour => (
              <div key={tour.id} className="flex flex-col rounded-2xl border border-[#d4e6da] bg-white p-5 shadow-sm">
                <img src={tour.image} alt={tour.name} className="mb-4 h-32 w-full rounded-xl object-cover" />
                <h3 className="font-display text-lg font-bold text-[#0f3d2e]">{tour.name}</h3>
                <p className="text-xs text-[#6a7d72]">{tour.duration} · {formatPKR(tour.price)}</p>
                <div className="mt-auto flex gap-2 pt-4">
                  <button onClick={() => handleEdit(tour)} className="flex-1 rounded-lg border border-[#0f3d2e]/15 px-3 py-2 text-xs font-bold text-[#0f3d2e] hover:bg-[#eef5f0]">Edit</button>
                  <button onClick={() => handleDelete(tour.id)} className="flex-1 rounded-lg border border-red-200 px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function formatPKR(value: number) {
  return new Intl.NumberFormat("en-PK", { style: "currency", currency: "PKR", maximumFractionDigits: 0 }).format(value);
}
