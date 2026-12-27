import { redirect } from "next/navigation";
import Link from "@/components/demo/link";
import PlaceholderContent from "@/components/demo/placeholder-content";
import { ContentLayout } from "@/components/admin-panel/content-layout";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { pageMetadata } from "@/lib/utils/seo";
import { getUserSession } from "@/lib/auth/session/check-auth";
import { voiceAgentsDbActions } from "../_actions/voice-agents-db-actions";
import VoiceAgentsChooser from "./_components/voice-agents-chooser";

export const metadata = pageMetadata(
    "AI IELTS Speaking Trainer",
    "Practice IELTS Speaking with an AI examiner and improve fluency, pronunciation, vocabulary, and confidence.",
    "/ielts-speaking-partner"
);


export default async function UsersPage({ searchParams }: { searchParams: { showPricingPopup?: string | string[] }; }) {

    const session = await getUserSession();
    if (session?.role !== "user" || !session.userId) redirect("/login/user");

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
                            AI IELTS Speaking Trainer
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                            Practice real IELTS Speaking tests with an AI examiner.
                            Improve fluency, pronunciation, vocabulary, and confidence through realistic conversations.
                        </p>
                    </div>

                    <figure className="mx-auto mb-12 max-w-3xl">
                        <figcaption className="mb-3 text-center text-sm font-medium text-muted-foreground">
                            Meet Emma · IELTS Speaking Demo
                        </figcaption>
                        <video
                            className="block max-h-[85vh] w-full rounded-2xl border border-border bg-black"
                            src="/avatars/iki-introduction-video.mp4"
                            poster="/avatars/iki-introduction-poster.png"
                            controls
                            playsInline
                            preload="none"
                            aria-label="Emma introduces IELTS Speaking practice"
                        />
                    </figure>

                    <VoiceAgentsChooser secondsRemaining={secondsRemaining} showPricingPopup={searchParams.showPricingPopup === "true"} />
                </div>
            </PlaceholderContent>
        </ContentLayout>
    );
}
