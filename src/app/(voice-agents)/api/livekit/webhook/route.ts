import { createClient } from "@supabase/supabase-js";
import { WebhookReceiver, type WebhookEvent } from "livekit-server-sdk";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const noContent = () => new NextResponse(null, { status: 204 });

export async function POST(req: NextRequest) {
    const { LIVEKIT_API_KEY, LIVEKIT_API_SECRET, NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, } = process.env;
    if (!LIVEKIT_API_KEY || !LIVEKIT_API_SECRET || !NEXT_PUBLIC_SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) { return NextResponse.json({ error: "Webhook is not configured" }, { status: 500 }); }

    let event: WebhookEvent;
    try {
        event = await new WebhookReceiver(LIVEKIT_API_KEY, LIVEKIT_API_SECRET).receive(await req.text(), req.headers.get("Authorization") ?? "");
    } catch {
        return NextResponse.json({ error: "Invalid webhook signature or payload" }, { status: 401 });
    }

    if (event.event !== "participant_left") return noContent();

    const roomMatch = /^voice-practice-([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/i.exec(event.room?.name ?? "");
    if (!roomMatch) return noContent();

    const sessionId = roomMatch[1];
    const participant = event.participant;
    if (!participant?.sid || participant.identity !== `voice-user-${sessionId}`) return noContent();

    const leftAtMs = Number(event.createdAt) * 1000;
    const joinedAtMs = Number(participant.joinedAtMs) || Number(participant.joinedAt) * 1000;
    const maxDateMs = 8_640_000_000_000_000;

    if (!Number.isSafeInteger(leftAtMs) || leftAtMs <= 0 || leftAtMs > maxDateMs || !Number.isSafeInteger(joinedAtMs) || joinedAtMs <= 0 || joinedAtMs > maxDateMs) { return NextResponse.json({ error: "Invalid participant timestamps" }, { status: 400 }); }

    const usedSeconds = Math.max(0, Math.floor((leftAtMs - joinedAtMs) / 1000));

    const supabase = createClient(NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false, autoRefreshToken: false }, });

    try {
        const { data: session, error } = await supabase.from("voice_agents_sessions")
            .update({
                started_at: new Date(joinedAtMs).toISOString(),
                used_seconds: usedSeconds,
            })
            .eq("id", sessionId)
            .is("used_seconds", null)
            .select("user_id")
            .maybeSingle();

        if (error) throw error;
        if (!session || usedSeconds === 0) return noContent();

        for (let attempt = 0; attempt < 5; attempt++) {
            const { data: balance, error: readError } = await supabase.from("voice_agents_time_balance")
                .select("seconds_remaining")
                .eq("user_id", session.user_id)
                .single();

            if (readError) throw readError;

            const { data: updated, error: updateError } = await supabase.from("voice_agents_time_balance")
                .update({ seconds_remaining: Math.max(0, balance.seconds_remaining - usedSeconds) })
                .eq("user_id", session.user_id)
                .eq("seconds_remaining", balance.seconds_remaining)
                .select("user_id")
                .maybeSingle();

            if (updateError) throw updateError;
            if (updated) return noContent();
        }

        throw new Error("Practice balance changed during each deduction attempt");
    } catch (error) {
        console.error("Could not record LiveKit practice usage", { sessionId, usedSeconds, error });
        return NextResponse.json({ error: "Could not record practice usage" }, { status: 500 });
    }
}
