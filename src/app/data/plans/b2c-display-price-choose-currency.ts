"use client";

import { useEffect, useState } from "react";

type PlanPrices = { priceInr: number; priceUsd: number };

let countryLookup: Promise<string | undefined> | undefined;

async function resolve_display_inr_or_usd({ priceInr, priceUsd }: PlanPrices) {
    countryLookup ??= fetch("https://api.country.is/", { signal: AbortSignal.timeout(3000), })
        .then(async (response) => {
            if (!response.ok) return undefined;
            const { country } = await response.json();
            return typeof country === "string" ? country : undefined;
        })
        .catch(() => undefined);

    return (await countryLookup) === "IN" ? `₹${priceInr}` : `$${priceUsd.toFixed(2)}`;
}

export function useB2CDisplayPrice({ priceInr, priceUsd }: PlanPrices) {
    const [price, setPrice] = useState(`$${priceUsd.toFixed(2)}`);

    useEffect(() => {
        let active = true;
        void resolve_display_inr_or_usd({ priceInr, priceUsd }).then((displayPrice) => { if (active) setPrice(displayPrice); });
        return () => { active = false; };
    }, [priceInr, priceUsd]);

    return price;
}
