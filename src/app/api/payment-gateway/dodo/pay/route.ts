import { NextRequest, NextResponse } from "next/server";
import { B2CPlanId, getDodoB2CProductId, getDodoVoiceAgentsProductId, requireB2CPlan, requireB2CVoiceAgentsPlan } from "@/app/data/plans/b2c-plans";

const getDodoBaseUrl = () => process.env.NODE_ENV === "production" ? "https://live.dodopayments.com" : "https://test.dodopayments.com";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
    const { planId, redirectUrl, userId, TYPE } = await req.json();

    let plan: ReturnType<typeof requireB2CPlan> | ReturnType<typeof requireB2CVoiceAgentsPlan> | undefined;
    let duration: number | undefined;
    let productId: string | undefined;

    if (TYPE === "B2C_V1_FIXED") {
        plan = requireB2CPlan(planId as B2CPlanId);
        duration = plan.durationDays;
        productId = getDodoB2CProductId(plan.id);
    }
    if (TYPE === "B2C_VOICE_AGENTS") {
        plan = requireB2CVoiceAgentsPlan(planId);
        productId = getDodoVoiceAgentsProductId(plan.id);
    }

    if (!plan) { return NextResponse.json({ error: "Invalid TYPE" }, { status: 400 }); }

    if (!productId) { return NextResponse.json({ error: "Dodo product ID is not configured for this plan." }, { status: 503 }); }

    const returnUrl = `${redirectUrl}?provider=dodo&amount=${plan.priceInr * 100}&type=${TYPE}`;

    const response = await fetch(`${getDodoBaseUrl()}/checkouts`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${process.env.DODO_PAYMENTS_API_KEY}`, "Content-Type": "application/json"
        },
        body: JSON.stringify({
            product_cart: [{ product_id: productId, quantity: 1 }],
            return_url: returnUrl,
            metadata: {
                planId: plan.id,
                userId,
                duration,
                priceInr: String(plan.priceInr),
                voice_secondsPurchased: "secondsPurchased" in plan ? String(plan.secondsPurchased) : undefined,
                TYPE
            }
        })
    });

    const data = await response.json();

    if (!response.ok) {
        return NextResponse.json({ error: data?.message ?? "Dodo checkout failed" }, { status: response.status });
    }

    return NextResponse.json({ redirectUrl: data.checkout_url });
}
