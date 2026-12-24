import { NextRequest, NextResponse } from "next/server";
import { AccessToken } from "livekit-server-sdk";
import { RoomAgentDispatch, RoomConfiguration } from "@livekit/protocol";
import { type AgentType } from "@/app/(voice-agents)/agent/page";
import { getUserSession } from "@/lib/auth/session/check-auth";
import { voiceAgentsDbActions } from "../../../_actions/voice-agents-db-actions";


const LIVEKIT_API_KEY = process.env.LIVEKIT_API_KEY;
const LIVEKIT_API_SECRET = process.env.LIVEKIT_API_SECRET;
const LIVEKIT_URL = process.env.LIVEKIT_URL;

export async function POST(req: NextRequest) {
    if (!LIVEKIT_API_KEY || !LIVEKIT_API_SECRET || !LIVEKIT_URL) { return NextResponse.json({ error: "LiveKit is not configured" }, { status: 500 }); }

    const { agentType } = await req.json() as { agentType: AgentType };

    const sessionId = await createPracticeSession();
    if (typeof sessionId !== "string") return sessionId;

    const roomName = `voice-practice-${sessionId}`;
    const identity = `voice-user-${sessionId}`;
    const agentName = `my-agent`;

    const at = new AccessToken(LIVEKIT_API_KEY, LIVEKIT_API_SECRET, { identity, name: identity });

    at.metadata = JSON.stringify({ agentType });

    at.addGrant({ room: roomName, roomJoin: true, canPublish: true, canSubscribe: true });

    at.roomConfig = new RoomConfiguration({ agents: [new RoomAgentDispatch({ agentName })] });

    return NextResponse.json({ token: await at.toJwt(), serverUrl: LIVEKIT_URL, roomName });
}

async function createPracticeSession() {
    const user = await getUserSession();
    if (user?.role !== "user" || !user.userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const session = await voiceAgentsDbActions().sessions.create(user.userId) as { id: string } | null;
    if (!session?.id) {
        return NextResponse.json({ error: "Could not create practice session" }, { status: 500 });
    }

    return session.id;
}
