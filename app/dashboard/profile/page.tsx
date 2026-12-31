"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useToast } from "@/components/Toast";
import { Upload, Save, ArrowLeft } from "lucide-react";
import Link from "next/link";

const COUNTIES = ["Nairobi","Kiambu","Mombasa","Kisumu","Nakuru","Eldoret","Thika","Machakos"];

export default function ProfileEditorPage() {
  const router = useRouter();
  const supabase = createClient();
  const { toast } = useToast();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [skillsText, setSkillsText] = useState("");

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push("/login"); return; }
      const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single();
      setProfile(data);
      setSkillsText((data?.skills ?? []).join(", "));
      setLoading(false);
    }
    load();
  }, []);

  async function save() {
    if (!profile) return;
    setSaving(true);
    const skills = skillsText.split(",").map((s: string) => s.trim()).filter(Boolean);
    const { error } = await supabase.from("profiles").update({
      full_name: profile.full_name,
      county: profile.county,
      bio: profile.bio,
      hourly_rate: Number(profile.hourly_rate) || 0,
      whatsapp: profile.whatsapp,
      is_available: profile.is_available,
      skills,
    }).eq("id", profile.id);
    setSaving(false);
    if (error) toast(error.message, "error");
    else toast("Profile saved", "success");
  }

  async function uploadAvatar(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !profile) return;
    const path = `${profile.id}/avatar-${Date.now()}.${file.name.split(".").pop()}`;
    const { error } = await supabase.storage.from("avatars").upload(path, file, { upsert: true });
    if (error) { toast(error.message, "error"); return; }
    const { data } = supabase.storage.from("avatars").getPublicUrl(path);
    await supabase.from("profiles").update({ avatar_url: data.publicUrl }).eq("id", profile.id);
    setProfile({ ...profile, avatar_url: data.publicUrl });
    toast("Photo updated", "success");
  }

  if (loading || !profile) return <div className="p-10 text-center text-sm text-[#6B6058]">Loading...</div>;

  return (
    <div className="min-h-screen bg-[#FAF8F5] px-4 py-10 pb-24">
      <div className="mx-auto max-w-2xl">
        <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-[#6B6058] hover:text-[#D9531E]">
          <ArrowLeft className="h-4 w-4" /> Back to Dashboard
        </Link>
        <h1 className="mt-4 text-2xl font-extrabold">Edit Your Profile</h1>

        <div className="mt-6 space-y-5 rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-[#FDF0D5] text-xl font-bold text-[#B45309]">
              {profile.avatar_url ? <img src={profile.avatar_url} className="h-full w-full object-cover" /> : profile.full_name?.[0]}
            </div>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-black/10 px-4 py-2 text-sm font-semibold hover:bg-gray-50">
              <Upload className="h-4 w-4" /> Upload Photo
              <input type="file" accept="image/*" className="hidden" onChange={uploadAvatar} />
            </label>
          </div>

          <div>
            <label className="text-sm font-semibold">Full Name</label>
            <input value={profile.full_name || ""} onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
              className="mt-1 w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none" />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-semibold">County</label>
              <select value={profile.county || "Nairobi"} onChange={(e) => setProfile({ ...profile, county: e.target.value })}
                className="mt-1 w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none">
                {COUNTIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold">Hourly Rate (KSh)</label>
              <input type="number" value={profile.hourly_rate || 0} onChange={(e) => setProfile({ ...profile, hourly_rate: e.target.value })}
                className="mt-1 w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none" />
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold">WhatsApp Number</label>
            <input value={profile.whatsapp || ""} onChange={(e) => setProfile({ ...profile, whatsapp: e.target.value })}
              placeholder="+2547XXXXXXXX"
              className="mt-1 w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none" />
          </div>

          <div>
            <label className="text-sm font-semibold">Bio</label>
            <textarea value={profile.bio || ""} onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              rows={4} className="mt-1 w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none" />
          </div>

          <div>
            <label className="text-sm font-semibold">Skills (comma separated)</label>
            <input value={skillsText} onChange={(e) => setSkillsText(e.target.value)}
              placeholder="Pipe repair, Water heater installation"
              className="mt-1 w-full rounded-xl border border-black/10 px-4 py-3 text-sm outline-none" />
          </div>

          <label className="flex items-center gap-3 rounded-xl bg-[#FDF6E9] px-4 py-3">
            <input type="checkbox" checked={!!profile.is_available} onChange={(e) => setProfile({ ...profile, is_available: e.target.checked })}
              className="h-4 w-4 accent-[#E86C2C]" />
            <span className="text-sm font-semibold">Available for new jobs</span>
          </label>

          <button onClick={save} disabled={saving}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D9531E] to-[#F4B93E] py-3.5 font-extrabold text-[#1E1208] disabled:opacity-60">
            <Save className="h-4 w-4" /> {saving ? "Saving..." : "Save Profile"}
          </button>
        </div>
      </div>
    </div>
  );
}
