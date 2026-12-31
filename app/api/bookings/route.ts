import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { worker_id, trade, description, budget, location, scheduled_date } = body;
    if (!worker_id || !trade) return NextResponse.json({ error: "worker_id and trade required" }, { status: 400 });

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { data, error } = await supabase.from("bookings").insert({
      client_id: user.id,
      worker_id,
      trade,
      description: description || "",
      budget: budget ? Number(budget) : null,
      location: location || "",
      scheduled_date: scheduled_date || null,
      status: "pending",
    }).select().single();

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });

    // notify worker
    const admin = createAdminClient();
    await admin.from("notifications").insert({
      profile_id: worker_id,
      title: "New booking request",
      body: description || `A client requested your ${trade} service`,
      link: "/dashboard",
    });

    return NextResponse.json({ booking: data });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message ?? "Unexpected error" }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { data } = await supabase.from("bookings").select("*").or(`client_id.eq.${user.id},worker_id.eq.${user.id}`).order("created_at", { ascending: false });
    return NextResponse.json({ bookings: data ?? [] });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message ?? "Unexpected error" }, { status: 500 });
  }
}
