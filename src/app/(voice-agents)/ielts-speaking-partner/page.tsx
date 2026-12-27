import { redirect } from "next/navigation";
import { Check } from "lucide-react";
import Link from "@/components/demo/link";
import PlaceholderContent from "@/components/demo/placeholder-content";
import { ContentLayout } from "@/components/admin-panel/content-layout";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { pageMetadata } from "@/lib/utils/seo";
import { getUserSession } from "@/lib/auth/session/check-auth";
import { voiceAgentsDbActions } from "../_actions/voice-agents-db-actions";
import VoiceAgentsChooser from "./_components/voice-agents-chooser";
import VoiceAgentsLandingPageIntroVideo from "./_components/voice-agents-landing-page-intro-video";

export const metadata = pageMetadata(
    "AI IELTS Speaking Trainer",
    "Practice IELTS Speaking with an AI examiner and improve fluency, pronunciation, vocabulary, and confidence.",
    "/ielts-speaking-partner"
);


export default async function UsersPage({ searchParams }: { searchParams: { showPricingPopup?: string | string[] }; }) {

    const session = await getUserSession();
    if (session?.role !== "user" || !session.userId) redirect("/login/user?redirectUrl=/ielts-speaking-partner");

    const secondsRemaining = await voiceAgentsDbActions.getPracticeSeconds(session.userId);

    return (
        <ContentLayout title="IELTS GO GLOBAL">
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink asChild>
                            <Link href="/">Home</Link>
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbLink asChild>
                            <Link href="#">Dashboard</Link>
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>
            <PlaceholderContent >
                <div className="container px-4 md:px-6 py-12 relative">
                    <div className="text-center max-w-3xl mx-auto mb-12" >
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
                            Master IELTS Speaking
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                            Practice real IELTS Speaking questions with your
                            <span className="text-primary text-2xl font-semibold tracking-[-0.04em]">
                                {"  "} Personal AI Trainer. {"  "}
                            </span>
                            <div className="hidden sm:block">
                                Get instant feedback, improve your
                                grammar and sentence structure, expand your vocabulary, and speak English with greater fluency and confidence.
                            </div>
                        </p>
                        <SpeakingPracticeHighlights />
                    </div>

                    <VoiceAgentsLandingPageIntroVideo />

                    <VoiceAgentsChooser secondsRemaining={secondsRemaining} showPricingPopup={searchParams.showPricingPopup === "true"} />
                </div>
            </PlaceholderContent>
        </ContentLayout>
    );
}

function SpeakingPracticeHighlights() {
    return (
        <ul className="text-lg md:text-xl mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {["Speak.", "Get Corrected.", "Improve.", "Score Higher."].map((label) => (
                <li key={label} className="flex items-center gap-1">
                    <Check aria-hidden="true" className="size-3 text-primary" />
                    <span className="font-semibold tracking-[-0.04em]">
                        {label}
                    </span>
                </li>
            ))}
        </ul>
    );
}
