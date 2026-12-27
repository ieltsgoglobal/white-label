"use client";

export default function VoiceAgentsLandingPageIntroVideo() {
    return (
        <figure className="mx-auto mb-12 max-w-3xl">
            <video
                className="block max-h-[85vh] w-full rounded-2xl border border-border bg-black"
                src="/avatars/iki-introduction-video.mp4"
                poster="/avatars/iki-introduction-poster.png"
                controls
                autoPlay
                playsInline
                aria-label="Emma introduces IELTS Speaking practice"
            />
        </figure>
    );
}
