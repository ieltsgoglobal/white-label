"use client";

export default function VoiceAgentsLandingPageIntroVideo() {
    return (
        <figure className="mx-auto mb-12 max-w-3xl">
            <figcaption className="mb-3 text-center text-sm font-medium text-muted-foreground">
                Meet Emma · IELTS Speaking Demo
            </figcaption>
            <video
                className="block max-h-[85vh] w-full rounded-2xl border border-border bg-black"
                src="/avatars/iki-introduction-video.mp4"
                poster="/avatars/iki-introduction-poster.png"
                controls
                autoPlay
                playsInline
                loop
                aria-label="Emma introduces IELTS Speaking practice"
            />
        </figure>
    );
}
