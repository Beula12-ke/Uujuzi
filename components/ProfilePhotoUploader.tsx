"use client";
import React, { useRef, useState } from "react";
import { Camera, Upload, Loader2, Check } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useToast } from "@/components/Toast";

type Props = {
  profileId: string;
  currentUrl?: string | null;
  fullName?: string | null;
  onUploaded?: (url: string) => void;
  compact?: boolean;
};

export function ProfilePhotoUploader({
  profileId,
  currentUrl,
  fullName,
  onUploaded,
  compact = false,
}: Props) {
  const supabase = createClient();
  const { toast } = useToast();
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(currentUrl ?? null);
  const [uploading, setUploading] = useState(false);
  const [done, setDone] = useState(false);

  async function compressIfNeeded(file: File): Promise<File> {
    const MAX_DIM = 1024;
    const MAX_BYTES = 800 * 1024;
    if (file.size <= MAX_BYTES && file.type !== "image/png") return file;

    return new Promise((resolve) => {
      const img = new window.Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(url);
        let { width, height } = img;
        if (width > MAX_DIM || height > MAX_DIM) {
          const ratio = Math.min(MAX_DIM / width, MAX_DIM / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(file);
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => {
            if (!blob) return resolve(file);
            resolve(new File([blob], file.name.replace(/\.[^.]+$/, ".jpg"), { type: "image/jpeg" }));
          },
          "image/jpeg",
          0.82
        );
      };
      img.onerror = () => resolve(file);
      img.src = url;
    });
  }

  async function handleFile(file: File) {
    if (!file.type.startsWith("image/")) {
      toast("Please choose an image file", "error");
      return;
    }
    setUploading(true);
    setDone(false);
    try {
      const optimized = await compressIfNeeded(file);
      const ext = optimized.name.split(".").pop() || "jpg";
      const path = `${profileId}/avatar-${Date.now()}.${ext}`;

      const { error: upErr } = await supabase.storage
        .from("avatars")
        .upload(path, optimized, { upsert: true, cacheControl: "3600" });

      if (upErr) throw upErr;

      const { data } = supabase.storage.from("avatars").getPublicUrl(path);
      const publicUrl = `${data.publicUrl}?t=${Date.now()}`;

      const { error: dbErr } = await supabase
        .from("profiles")
        .update({ avatar_url: publicUrl })
        .eq("id", profileId);

      if (dbErr) throw dbErr;

      setPreview(publicUrl);
      setDone(true);
      toast("Profile photo updated", "success");
      onUploaded?.(publicUrl);
      setTimeout(() => setDone(false), 2000);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Upload failed";
      toast(msg, "error");
    } finally {
      setUploading(false);
    }
  }

  if (compact) {
    return (
      <>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="inline-flex items-center gap-1.5 rounded-xl border border-black/10 bg-white px-3.5 py-2 text-xs font-bold text-[#5C524A] hover:border-[#E86C2C]/50 hover:text-[#D9531E] disabled:opacity-60"
        >
          {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : done ? <Check className="h-3.5 w-3.5 text-[#1F7A70]" /> : <Camera className="h-3.5 w-3.5" />}
          {uploading ? "Uploading..." : done ? "Saved" : "Change Photo"}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void handleFile(f);
            e.target.value = "";
          }}
        />
      </>
    );
  }

  return (
    <div
      onClick={() => !uploading && inputRef.current?.click()}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        const f = e.dataTransfer.files?.[0];
        if (f) void handleFile(f);
      }}
      className="group relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-black/15 bg-[#FDF6E9] p-6 text-center transition hover:border-[#E86C2C]"
    >
      <div className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-white shadow ring-4 ring-white">
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt={`${fullName ?? "Worker"} profile photo`} className="h-full w-full object-cover" />
        ) : (
          <Camera className="h-8 w-8 text-[#E86C2C]" />
        )}
        {uploading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <Loader2 className="h-6 w-6 animate-spin text-white" />
          </div>
        )}
      </div>

      <p className="mt-3 text-sm font-bold text-[#1E1B18]">
        {uploading ? "Uploading your photo..." : "Tap or drag a photo here"}
      </p>
      <p className="mt-0.5 text-xs text-[#6B6058]">
        JPG or PNG · auto-resized so it loads fast on any phone
      </p>

      <span className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-[#D9531E] px-4 py-2 text-xs font-bold text-white">
        <Upload className="h-3.5 w-3.5" /> Choose Photo
      </span>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) void handleFile(f);
          e.target.value = "";
        }}
      />
    </div>
  );
}
