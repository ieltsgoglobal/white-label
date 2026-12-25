// @ts-ignore: Next.js 14 provides this marker through a bundler alias without TypeScript declarations.
import 'server-only';

import { createClient, type PostgrestError } from '@supabase/supabase-js';

type VoiceAgentsTimeBalance = {
    user_id: string;
    seconds_remaining: number;
};

type VoiceAgentsSession = {
    id: string;
    user_id: string;
    created_at: string;
    started_at: string | null;
    used_seconds: number | null;
};

type VoiceAgentsPurchase = {
    payment_id: string;
    user_id: string;
    amount_paise: number;
    seconds_purchased: number;
    created_at: string;
};

type VoiceAgentsSessionUpdate = Partial<Pick<VoiceAgentsSession, 'started_at' | 'used_seconds'>>;
type VoiceAgentsPurchaseUpdate = Partial<Pick<VoiceAgentsPurchase, 'amount_paise' | 'seconds_purchased'>>;

type Database = {
    public: {
        Tables: {
            voice_agents_time_balance: {
                Row: VoiceAgentsTimeBalance;
                Insert: { user_id: string; seconds_remaining?: number };
                Update: { seconds_remaining?: number };
                Relationships: [];
            };
            voice_agents_sessions: {
                Row: VoiceAgentsSession;
                Insert: { user_id: string };
                Update: VoiceAgentsSessionUpdate;
                Relationships: [];
            };
            voice_agents_purchases: {
                Row: VoiceAgentsPurchase;
                Insert: Omit<VoiceAgentsPurchase, 'created_at'>;
                Update: VoiceAgentsPurchaseUpdate;
                Relationships: [];
            };
        };
        Views: Record<never, never>;
        Functions: Record<never, never>;
    };
};

const supabase = createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

function readResult<T>(result: { data: T; error: null } | { data: null; error: PostgrestError }): T {
    if (result.error) throw result.error;
    return result.data;
}

async function createVoiceAgentsTimeBalance(userId: string, secondsRemaining: number) {
    return readResult(await supabase
        .from('voice_agents_time_balance')
        .insert({ user_id: userId, seconds_remaining: secondsRemaining })
        .select()
        .single()
        .overrideTypes<VoiceAgentsTimeBalance, { merge: false }>());
}

async function getVoiceAgentsTimeBalance(userId: string): Promise<VoiceAgentsTimeBalance | null> {
    const result = await supabase
        .from('voice_agents_time_balance')
        .select()
        .eq('user_id', userId)
        .maybeSingle()
        .overrideTypes<VoiceAgentsTimeBalance | null, { merge: false }>();

    return readResult(result);
}

async function createVoiceAgentsSession(userId: string) {
    return readResult(await supabase
        .from('voice_agents_sessions')
        .insert({ user_id: userId })
        .select()
        .single()
        .overrideTypes<VoiceAgentsSession, { merge: false }>());
}

async function getPracticeSeconds(userId: string): Promise<number> {
    const balance = await getVoiceAgentsTimeBalance(userId);
    if (balance) return balance.seconds_remaining;

    const [sessions, purchases] = await Promise.all([
        supabase.from('voice_agents_sessions').select('id').eq('user_id', userId).limit(1),
        supabase.from('voice_agents_purchases').select('payment_id').eq('user_id', userId).limit(1),
    ]);

    if (readResult(sessions).length > 0 || readResult(purchases).length > 0) return 0;

    try {
        // give 3 min to new users
        return (await createVoiceAgentsTimeBalance(userId, 180)).seconds_remaining;
    } catch (error) {
        if ((error as PostgrestError | null)?.code === '23505') {
            const existingBalance = await getVoiceAgentsTimeBalance(userId);
            if (existingBalance) return existingBalance.seconds_remaining;
        }
        throw error;
    }
}

export const voiceAgentsDbActions = {
    createVoiceAgentsSession,
    getPracticeSeconds,
    getVoiceAgentsTimeBalance,
};
