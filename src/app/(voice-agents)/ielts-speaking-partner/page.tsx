import Link from "@/components/demo/link";
import PlaceholderContent from "@/components/demo/placeholder-content";
import { ContentLayout } from "@/components/admin-panel/content-layout";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/utils/seo";
import UIVerse_VoiceAgentsChooseAgent_Card from "./_components/uiverse-voice-agents-choose-agent-card";
import VoiceAgentsBillingPopup from "../_components/voice-agents-billing-popup";

export const metadata = pageMetadata(
    "AI IELTS Speaking Partner",
    "Practice IELTS Speaking with an AI examiner and improve fluency, pronunciation, vocabulary, and confidence.",
    "/ielts-speaking-partner"
);

export default function UsersPage() {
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
                            AI IELTS Speaking Partner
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

                    <div className="grid justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        <UIVerse_VoiceAgentsChooseAgent_Card
                            title={"Part 1\nIntroduction and Interview"}
                            description="Answer questions about yourself and familiar topics."
                            href="/agent?agentType=ielts-speaking-partner-task1"
                        />
                        <UIVerse_VoiceAgentsChooseAgent_Card
                            title={"Part 2\nIndividual Long Turn"}
                            description="Prepare for one minute, then speak for up to two minutes on a cue card topic."
                            href="/agent?agentType=ielts-speaking-partner-task2"
                        />
                        <UIVerse_VoiceAgentsChooseAgent_Card
                            title={"Part 3\nDiscussion"}
                            description="Discuss broader questions related to the Part 2 topic."
                            href="/agent?agentType=ielts-speaking-partner-task3"
                        />
                        <VoiceAgentsBillingPopup />
                    </div>
                </div>
            </PlaceholderContent>
        </ContentLayout>
    );
}
