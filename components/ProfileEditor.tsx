"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Pencil, Check, X, MapPin, Phone } from "lucide-react";

export function ProfileEditor({ profile, onSaved }: { profile: any; onSaved: (p: any) => void }) {
  const supabase = createClient();
  const [editing, setEditing] = useState(false);
  const [bio, setBio] = useState(profile.bio || "");
  const [county, setCounty] = useState(profile.county || "");
  const [whatsapp, setWhatsapp] = useState(profile.whatsapp || "");
  const [skills, setSkills] = useState((profile.skills || []).join(", "));
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    const { data, error } = await supabase.from("profiles").update({
      bio,
      county,
      whatsapp,
      skills: skills.split(",").map((s: string) => s.trim()).filter(Boolean),
    }).eq("id", profile.id).select().single();
    setSaving(false);
    if (error) { alert(error.message); return; }
    onSaved(data);
    setEditing(false);
  }

  if (!editing) {
    return (
      <button onClick={() => setEditing(true)} className="flex items-center gap-1.5 rounded-xl border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-[#5C524A] hover:bg-gray-50">
        <Pencil className="h-4 w-4" /> Edit Profile
      </button>
    );
  }

  return (
    <div className="mt-4 rounded-2xl border border-black/10 bg-white p-5 shadow-sm">
      <h3 className="font-bold text-[#1E1B18]">Edit Profile</h3>
      <div className="mt-3 space-y-3">
        <div>
          <label className="text-xs font-semibold text-[#6B6058]">Bio</label>
          <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={3}
            className="mt-1 w-full rounded-xl border border-black/10 bg-[#FAF8F5] px-3 py-2 text-sm outline-none" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-[#6B6058]">County</label>
            <div className="relative mt-1">
              <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input value={county} onChange={(e) => setCounty(e.target.value)}
                className="w-full rounded-xl border border-black/10 bg-[#FAF8F5] py-2 pl-9 pr-3 text-sm outline-none" />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-[#6B6058]">WhatsApp</label>
            <div className="relative mt-1">
              <Phone className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)}
                className="w-full rounded-xl border border-black/10 bg-[#FAF8F5] py-2 pl-9 pr-3 text-sm outline-none" />
            </div>
          </div>
        </div>
        <div>
          <label className="text-xs font-semibold text-[#6B6058]">Skills (comma separated)</label>
          <input value={skills} onChange={(e) => setSkills(e.target.value)}
            className="mt-1 w-full rounded-xl border border-black/10 bg-[#FAF8F5] px-3 py-2 text-sm outline-none" />
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <button onClick={save} disabled={saving}
          className="flex items-center gap-1.5 rounded-xl bg-[#D9531E] px-4 py-2 text-sm font-bold text-white hover:bg-[#b84316] disabled:opacity-60">
          <Check className="h-4 w-4" /> {saving ? "Saving..." : "Save"}
        </button>
        <button onClick={() => setEditing(false)} className="flex items-center gap-1.5 rounded-xl border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-[#5C524A]">
          <X className="h-4 w-4" /> Cancel
        </button>
      </div>
    </div>
  );
}
