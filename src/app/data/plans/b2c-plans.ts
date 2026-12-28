export type B2CPlanId = "b2c-7d" | "b2c-14d" | "b2c-21d" | "b2c-30d" | "b2c-test-7d" | "b2c-180d";

export interface B2CPlan {
    id: B2CPlanId;
    title: string;
    label: string;
    durationDays: number;
    priceInr: number;
    priceUsd: number;
    type: "B2C_V1_FIXED";
    isActive: boolean;
}

// special = new offer for marketing page

const B2C_PLANS: Record<B2CPlanId, B2CPlan> = {
    "b2c-7d": { id: "b2c-7d", title: "7-Day Access", label: "1-Week Validity", durationDays: 7, priceInr: 79, priceUsd: 0.85, type: "B2C_V1_FIXED", isActive: true },
    "b2c-14d": { id: "b2c-14d", title: "14-Day Access", label: "2-Week Validity", durationDays: 14, priceInr: 149, priceUsd: 1.61, type: "B2C_V1_FIXED", isActive: true },
    "b2c-21d": { id: "b2c-21d", title: "21-Day Access", label: "3-Week Validity", durationDays: 21, priceInr: 149, priceUsd: 1.61, type: "B2C_V1_FIXED", isActive: false }, // depricated
    "b2c-30d": { id: "b2c-30d", title: "30-Day Access", label: "4-Week Validity", durationDays: 30, priceInr: 249, priceUsd: 2.69, type: "B2C_V1_FIXED", isActive: true },
    "b2c-180d": { id: "b2c-180d", title: "6-Month Access", label: "6-Month Validity", durationDays: 180, priceInr: 949, priceUsd: 10.24, type: "B2C_V1_FIXED", isActive: true },
    "b2c-test-7d": { id: "b2c-test-7d", title: "7-Day Test", label: "1-Week Validity", durationDays: 7, priceInr: 1, priceUsd: 0.01, type: "B2C_V1_FIXED", isActive: process.env.NODE_ENV !== "production" },
};

export function getActiveB2CPlans(): B2CPlan[] {
    return Object.values(B2C_PLANS).filter(p => p.isActive);
}
export function requireB2CPlan(id: B2CPlanId): B2CPlan {
    const plan = B2C_PLANS[id];
    if (!plan || !plan.isActive) throw new Error("Invalid or inactive B2C planId");
    return plan;
}
export function computeB2CAmountPaise(plan: B2CPlan): number {
    return Math.round(plan.priceInr * 100);
}


// DODO data
export const DODO_B2C_PRODUCT_IDS: Record<"test" | "live", Partial<Record<B2CPlanId, string>>> = {
    // add them later as we dont need them rn
    test: {
        "b2c-7d": "",
        "b2c-14d": "",
        "b2c-30d": "",
        "b2c-180d": "",
        "b2c-test-7d": "pdt_0NjAz1VjCaE65NKgzrSI2",
    },
    live: {
        "b2c-7d": "pdt_0NjAwbpY4PyGo6L4jc2KU",
        "b2c-14d": "pdt_0NjAztIk0uf1uavDdCh51",
        "b2c-30d": "pdt_0NjB0407MNq2iZ1l145LU",
        "b2c-180d": "pdt_0NjB0GDGoi0hBmid55O5j",
    },
};

export function getDodoB2CProductId(planId: B2CPlanId) {
    const mode = process.env.NODE_ENV === "production" ? "live" : "test";
    return DODO_B2C_PRODUCT_IDS[mode][planId];
}


// COACHING CLASSES DEMO CODE

interface B2CCoachingPlan {
    id: string;
    title: string;
    priceInr: number;
    priceUsd: number;
    type: "B2C_V1_COACHING";
    isActive: boolean;
}

const B2C_COACHING_PLANS = {
    "b2c-coaching-demo": { id: "b2c-coaching-demo", title: "IELTS Demo Class", priceInr: 150, priceUsd: 1.62, type: "B2C_V1_COACHING", isActive: true, },
    "b2c-coaching-demo-test": { id: "b2c-coaching-demo-test", title: "IELTS Demo Class Test", priceInr: 1, priceUsd: 0.01, type: "B2C_V1_COACHING", isActive: true, },
} as const satisfies Record<string, B2CCoachingPlan>;

export type B2CCoachingPlanId = keyof typeof B2C_COACHING_PLANS;

export function requireB2CCoachingPlan(id: unknown) {
    const plan = typeof id === "string" && Object.hasOwn(B2C_COACHING_PLANS, id) ? B2C_COACHING_PLANS[id as B2CCoachingPlanId] : undefined;
    if (!plan?.isActive) throw new Error("Invalid or inactive B2C coaching planId");
    return plan;
}

// VOICE AGENTS PLANS PACK

const B2C_VOICE_AGENTS_PLANS = {
    "b2c-voice-agents-starter": { id: "b2c-voice-agents-starter", title: "Speaking Starter", priceInr: 39, priceUsd: 0.42, secondsPurchased: 600, isActive: true, },
    "b2c-voice-agents-practice": { id: "b2c-voice-agents-practice", title: "Speaking Practice", priceInr: 299, priceUsd: 3.23, secondsPurchased: 3600, isActive: true, },
    "b2c-voice-agents-plus": { id: "b2c-voice-agents-plus", title: "Speaking Plus Pack", priceInr: 499, priceUsd: 5.38, secondsPurchased: 7200, isActive: true, },
    "b2c-voice-agents-intensive": { id: "b2c-voice-agents-intensive", title: "Speaking Intensive", priceInr: 899, priceUsd: 9.70, secondsPurchased: 14400, isActive: true, },
    "b2c-voice-agents-test": { id: "b2c-voice-agents-test", title: "Speaking Test Pack", priceInr: 1, priceUsd: 0.01, secondsPurchased: 60, isActive: false, },
} as const;

export type B2CVoiceAgentsPlanId = keyof typeof B2C_VOICE_AGENTS_PLANS;

export function getB2CVoiceAgentsPlans() {
    return Object.values(B2C_VOICE_AGENTS_PLANS).filter((plan) => plan.isActive);
}

export function requireB2CVoiceAgentsPlan(id: unknown) {
    if (typeof id !== "string" || !Object.hasOwn(B2C_VOICE_AGENTS_PLANS, id)) { throw new Error("Invalid B2C voice agents planId"); }

    const plan = B2C_VOICE_AGENTS_PLANS[id as B2CVoiceAgentsPlanId];
    if (!plan.isActive) throw new Error("Inactive B2C voice agents planId");
    return plan;
}

export const DODO_VOICE_AGENTS_PRODUCT_IDS: Record<"test" | "live", Partial<Record<B2CVoiceAgentsPlanId, string>>> = {
    test: {
        "b2c-voice-agents-test": "pdt_0NjAz1VjCaE65NKgzrSI2",
    },
    live: {
        "b2c-voice-agents-starter": "pdt_0Nv48hi9bnMxN6kZrN6WN",
        "b2c-voice-agents-practice": "pdt_0NurrjNRp9EfgsQNYDVcb",
        "b2c-voice-agents-plus": "pdt_0Nurrmxj8QZ56CUB8k2J5",
        "b2c-voice-agents-intensive": "pdt_0NurrsbR8h0bsGiJ0ObxE",
    },
};

export function getDodoVoiceAgentsProductId(planId: B2CVoiceAgentsPlanId) {
    const mode = process.env.NODE_ENV === "production" ? "live" : "test";
    return DODO_VOICE_AGENTS_PRODUCT_IDS[mode][planId];
}
