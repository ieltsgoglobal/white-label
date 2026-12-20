// app/(student-auth)/practice-sets/listening/page.tsx
export const dynamic = "force-dynamic";

import { Suspense } from "react";
import ListeningContent from "./_components/ListeningContent";
import DotPulseLoader from "@/components/loaders/mock-tests/speaking/DotPulseLoader";

export default async function Page({ searchParams }: { searchParams: { attemptId?: string | string[] }; }) {

    return (
        <Suspense fallback={<DotPulseLoader />}>
            <ListeningContent searchParams={searchParams} />
        </Suspense>
    );
}