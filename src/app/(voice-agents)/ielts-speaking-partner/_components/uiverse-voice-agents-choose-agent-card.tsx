import { ArrowRightToLineIcon } from 'lucide-react';
import Link from 'next/link';
import { useId, type MouseEventHandler } from 'react';

type VoiceAgentsChooseAgentProps = {
    title?: string;
    description?: string;
    href?: string;
    onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
};

export default function UIVerse_VoiceAgentsChooseAgent_Card({ title = 'Less\nbut better', description = 'Everything you need,\nnothing more.', href, onClick }: VoiceAgentsChooseAgentProps) {
    const filterId = useId();
    const content = (
        <>
            <span
                aria-hidden="true"
                className="voice-agent-card-background"
                style={{ filter: `url("#${filterId}")` }}
            />
            <span className="voice-agent-card-title">{title}</span>
            <span className="voice-agent-card-description">{description}</span>
            <span className="voice-agent-card-button"><ArrowRightToLineIcon className='h-4' /></span>
        </>
    );

    return (
        <>
            <style>{cardStyles}</style>

            <svg className="voice-agent-card-filter" aria-hidden="true" focusable="false">
                <defs>
                    <filter id={filterId}>
                        <feTurbulence
                            type="turbulence"
                            baseFrequency="0.9"
                            numOctaves="2"
                            seed="1"
                            stitchTiles="stitch"
                            result="turbulence"
                        />
                        <feDisplacementMap
                            in="SourceGraphic"
                            in2="turbulence"
                            scale="30"
                            xChannelSelector="R"
                            yChannelSelector="G"
                        />
                    </filter>
                </defs>
            </svg>
            {href ? (
                <Link className="voice-agent-card" href={href} onClick={onClick}>
                    {content}
                </Link>
            ) : (
                <button type="button" className="voice-agent-card" onClick={onClick}>
                    {content}
                </button>
            )}
        </>
    );
}

const cardStyles = `
.voice-agent-card-filter {
    position: absolute;
    width: 0;
    height: 0;
}

.voice-agent-card {
    position: relative;
    display: block;
    width: min(100%, 300px);
    aspect-ratio: 1;
    overflow: hidden;
    background: #ececec;
    box-shadow: 0 10px 30px rgb(0 0 0 / 8%);
    font-family: "Space Grotesk", sans-serif;
}

.voice-agent-card:focus-visible {
    outline: 2px solid #732544;
    outline-offset: 4px;
}

.voice-agent-card-background {
    position: absolute;
    inset: -5%;
    background: radial-gradient(circle at 50% 100%,
            #f3ecde 20%,
            #e581a2 40% 50%,
            #fce3ec 55%);
}

.voice-agent-card-title,
.voice-agent-card-description {
    position: absolute;
    transition: letter-spacing 0.5s cubic-bezier(0.25, 1, 0.5, 1),
        transform 0.5s cubic-bezier(0.25, 1, 0.5, 1);
}

.voice-agent-card-title {
    top: 10%;
    left: 10%;
    right: 10%;
    background: linear-gradient(135deg, #e581a2, #ffb4c8);
    background-clip: text;
    color: transparent;
    font-size: 2rem;
    font-weight: 600;
    letter-spacing: -0.04em;
    line-height: 1.1;
    white-space: pre-line;
    filter: drop-shadow(0 4px 12px rgb(229 129 162 / 25%));
}

.voice-agent-card-description {
    right: 5%;
    bottom: 27%;
    left: 5%;
    color: rgb(255 255 255 / 90%);
    text-shadow: 0 4px 12px rgb(0 0 0 / 15%);
    font-size: 0.875rem;
    text-align: center;
    letter-spacing: 0.04em;
    line-height: 1.6;
    white-space: pre-line;
}
.voice-agent-card-button {
    position: absolute;
    bottom: 8%;
    left: 50%;
    display: grid;
    width: 2.25rem;
    height: 2.25rem;
    place-items: center;
    transform: translateX(-50%);
    border-radius: 50%;
    background: #fff;
    color: #732544;
    font-size: 0.875rem;
    font-weight: 600;
}

.voice-agent-card:is(:hover, :focus-visible) .voice-agent-card-title {
    letter-spacing: -0.01em;
    transform: translateY(-2px);
}

.voice-agent-card:is(:hover, :focus-visible) .voice-agent-card-description {
    letter-spacing: 0.08em;
    transform: translateY(-2px);
}

@media (prefers-reduced-motion: reduce) {

    .voice-agent-card-title,
    .voice-agent-card-description {
        transition: none;
    }
}`;
