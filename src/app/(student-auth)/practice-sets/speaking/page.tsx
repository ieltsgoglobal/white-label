import { Suspense } from "react";
import DotPulseLoader from "@/components/loaders/mock-tests/speaking/DotPulseLoader";
import SpeakingContent from "./_components/SpeakingContent";

export default function Page({ searchParams }: { searchParams: { attemptId?: string | string[] } }) {
    return (
        <Suspense fallback={<DotPulseLoader />}>
            <SpeakingContent searchParams={searchParams} />
        </Suspense>
    );
}