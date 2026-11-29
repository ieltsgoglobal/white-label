"use client";

import { useState } from "react";
import { ArrowUpRight, Video } from "lucide-react";
import Image from "next/image";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { requireB2CCoachingPlan, type B2CCoachingPlanId } from "@/app/data/plans/b2c-plans";

function CoachingClassesDemoPriceManagement() {
    const plan = requireB2CCoachingPlan("b2c-coaching-demo-test" satisfies B2CCoachingPlanId);
    const [pending, setPending] = useState(false);
    const [error, setError] = useState("");

    async function handlePayment() {
        setPending(true);
        setError("");

        try {
            const response = await fetch("/api/payment-gateway/phonepe/pay", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    userId: null,
                    TYPE: plan.type,
                    redirectUrl: `${window.location.origin}/coaching-batches`,
                    planId: plan.id,
                }),
            });
            if (!response.ok) throw new Error("PhonePe checkout request failed");

            const { redirectUrl } = await response.json();
            if (typeof redirectUrl !== "string" || !redirectUrl) {
                throw new Error("Missing PhonePe checkout URL");
            }
            window.location.assign(redirectUrl);
        } catch {
            setError("Could not start checkout. Please try again.");
            setPending(false);
        }
    }

    return (
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t bg-background px-5 py-4 sm:px-8">
            <div>
                <p className="leading-none">
                    <span className="text-2xl font-semibold tracking-tight">₹{plan.priceInr}</span>{" "}
                    <span className="text-xs text-muted-foreground sm:text-sm">per person</span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">Non-refundable demo fee</p>
            </div>
            <div className="space-y-1">
                <Button
                    type="button"
                    className="h-10 w-full rounded-xl px-5 sm:px-8"
                    onClick={handlePayment}
                    disabled={pending}
                >
                    {pending ? "Opening PhonePe…" : `Pay ₹${plan.priceInr}`}
                </Button>
                {error && <p role="alert" className="text-xs text-destructive">{error}</p>}
            </div>
        </div>
    );
}

// MISC CODE

export function CoachingClasses_BookDEMO_dialoge_popover_with_payemnt() {
    const [posterStatus, setPosterStatus] = useState<"loading" | "loaded" | "failed">("loading")

    return (
        <Dialog onOpenChange={(open) => { if (open) setPosterStatus("loading") }}>
            <DialogTrigger asChild>
                <Button className="h-10 px-5 font-semibold">Book Demo Class</Button>
            </DialogTrigger>
            <DialogContent className="max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-5xl grid-rows-[minmax(0,1fr)_auto] gap-0 overflow-hidden rounded-2xl p-0 sm:rounded-3xl">
                <div className="min-h-0 overflow-y-auto md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                    <div className="px-5 pb-6 pt-7 sm:px-8 md:col-start-2 md:row-start-1 md:self-center md:p-10">
                        <DialogHeader className="space-y-3 text-left">
                            <div className="flex items-center gap-2 text-sm font-medium text-rose-800 dark:text-rose-300">
                                <Video aria-hidden="true" className="h-4 w-4" />
                                Live online group demo
                            </div>
                            <DialogTitle className="max-w-[16ch] pr-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                                Try a class before joining a batch
                            </DialogTitle>
                            <DialogDescription className="max-w-prose text-sm leading-relaxed sm:text-base">
                                Meet the trainer, follow a live lesson with other learners, and ask questions about the course.
                            </DialogDescription>
                        </DialogHeader>

                        <section aria-labelledby="demo-class-faq" className="mt-6 rounded-2xl border bg-muted/30 px-4 pt-4 sm:mt-8 sm:px-5">
                            <h3 id="demo-class-faq" className="text-sm font-semibold">Frequently asked questions</h3>
                            <Accordion type="single" collapsible>
                                <AccordionItem value="format">
                                    <AccordionTrigger className="text-left">Is this a group class?</AccordionTrigger>
                                    <AccordionContent className="text-muted-foreground">
                                        Yes, you’ll attend a live online session with other learners.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="enrollment">
                                    <AccordionTrigger className="text-left">Do I have to enroll after the demo?</AccordionTrigger>
                                    <AccordionContent className="text-muted-foreground">
                                        No. You can decide whether to join after attending.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="online">
                                    <AccordionTrigger className="text-left">Can I attend from home?</AccordionTrigger>
                                    <AccordionContent className="text-muted-foreground">
                                        Yes. The trainer leads the demo live online.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="fee">
                                    <AccordionTrigger className="text-left">What does the ₹150 cover?</AccordionTrigger>
                                    <AccordionContent className="text-muted-foreground">
                                        It covers one person attending a single group demo class.
                                    </AccordionContent>
                                </AccordionItem>
                                <AccordionItem value="refund" className="border-b-0">
                                    <AccordionTrigger className="text-left">Is the demo fee refundable?</AccordionTrigger>
                                    <AccordionContent className="text-muted-foreground">
                                        The ₹150 demo fee is non-refundable.
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        </section>
                    </div>

                    <figure className="grid justify-items-center gap-3 border-t bg-rose-50/70 px-5 py-5 dark:bg-rose-950/20 md:col-start-1 md:row-start-1 md:border-r md:border-t-0 md:p-6">
                        <a
                            href="/coaching-batches/kc-dec-classes.jpeg"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Open the full December 2026 class schedule in a new tab"
                            className="relative block aspect-[1024/1535] w-[min(100%,33dvh,16rem)] self-center overflow-hidden rounded-xl bg-rose-100 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 dark:bg-rose-950 md:w-[min(100%,42dvh,20rem)]"
                        >
                            {posterStatus === "loading" && (
                                <span aria-hidden="true" className="absolute inset-0 bg-rose-200/60 motion-safe:animate-pulse dark:bg-rose-900/60" />
                            )}
                            {posterStatus === "failed" && (
                                <span className="absolute inset-0 grid place-items-center px-4 text-center text-sm">
                                    Open the full schedule
                                </span>
                            )}
                            <Image
                                src="/coaching-batches/kc-dec-classes.jpeg"
                                alt="December 2026 online coaching batch schedule by course"
                                fill
                                sizes="(min-width: 768px) 320px, 256px"
                                onLoad={() => setPosterStatus("loaded")}
                                onError={() => setPosterStatus("failed")}
                                className={`object-contain motion-safe:transition-opacity motion-safe:duration-300 ${posterStatus === "loaded" ? "opacity-100" : "opacity-0"}`}
                            />
                        </a>
                        <figcaption className="flex items-center gap-1.5 text-center text-xs font-medium text-muted-foreground">
                            December 2026 batch schedule
                            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                        </figcaption>
                    </figure>
                </div>

                <CoachingClassesDemoPriceManagement />
            </DialogContent>
        </Dialog>
    )
}
