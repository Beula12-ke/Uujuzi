import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { data: me } = await supabase.from("profiles").select("is_admin").eq("id", user.id).single();
    if (!me?.is_admin) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    const { userId } = await req.json();
    const admin = createAdminClient();
    await admin.from("profiles").update({ id_verified: true }).eq("id", userId);
    await admin.from("notifications").insert({ profile_id: userId, title: "ID Verified", body: "Your national ID has been verified.", link: "/dashboard" });
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message ?? "Error" }, { status: 500 });
  }
}
