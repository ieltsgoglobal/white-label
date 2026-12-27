'use client';

import { useEffect, useMemo } from 'react';
import { useSession } from '@livekit/components-react';

import { AgentSessionProvider } from '@/components/agents-ui/agent-session-provider';
import DotPulseLoader from '@/components/loaders/mock-tests/speaking/DotPulseLoader';
import { useSearchParams } from 'next/navigation';
import { ClientAgentSession } from '../_components/main-agent-session';
import { useSidebar } from '@/hooks/use-sidebar';
import { RoomEvent, TokenSource } from 'livekit-client';

export type AgentType =
    | 'ielts-speaking-partner-task1'
    | 'ielts-speaking-partner-task2'
    | 'ielts-speaking-partner-task3';

export default function Page() {
    const searchParams = useSearchParams();
    const agentType = searchParams.get('agentType') as AgentType;

    const tokenSource = useMemo(() => createAgentTokenSource(agentType), [agentType]);

    const session = useSession(tokenSource);

    // closes the sidebar on load
    useEffect(() => {
        useSidebar.getState().setIsOpen(false);
    }, []);

    useEffect(() => {
        const onDisconnected = () => { window.setTimeout(() => { window.location.replace('/ielts-speaking-partner?showPricingPopup=true'); }, 3000); }; // hack: make-user-stall so livkeit-webhooks updates-db
        session.room.once(RoomEvent.Disconnected, onDisconnected);
        session.start().catch(() => window.location.href = '/agent/unavailable');
        return () => {
            session.room.off(RoomEvent.Disconnected, onDisconnected);
            session.end();
        };
    }, []);

    if (!session.isConnected) return <DotPulseLoader />

    return (
        <AgentSessionProvider session={session}>
            <ClientAgentSession onEndSession={session.end} />
        </AgentSessionProvider>
    );
}


// MISC CODE


type TokenResponse = {
    token: string;
    serverUrl: string;
};

function createAgentTokenSource(agentType: AgentType) {
    return TokenSource.custom(async () => {
        const response = await fetch('/api/livekit/create-token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ agentType }),
        });

        if (!response.ok) {
            const body = await response.json().catch(() => null);
            throw new Error(body?.error ?? `LiveKit token request failed (${response.status})`);
        }

        const { token, serverUrl }: TokenResponse = await response.json();
        return { serverUrl, participantToken: token };
    });
}
