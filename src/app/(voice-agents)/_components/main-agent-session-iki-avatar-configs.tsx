'use client';

import { useEffect, useRef, useState } from 'react';
import type { AgentState, TrackReference } from '@livekit/components-react';
import { createAudioAnalyser, isAudioTrack } from 'livekit-client';
import { loadIkiModel, StandardParameter } from '@ikijs/format';
import type { IkiPlayer } from '@ikijs/engine';

export function ExaminerAvatar({
    state,
    audioTrack,
}: {
    state: AgentState;
    audioTrack?: TrackReference;
}) {
    const stageRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [ready, setReady] = useState(false);
    const stateRef = useRef(state);
    const readSpeechLevel = useRef<(() => number) | null>(null);
    const track = audioTrack?.publication.track;

    useEffect(() => {
        stateRef.current = state;
    }, [state]);

    useEffect(() => {
        if (!track || !isAudioTrack(track)) return;

        try {
            const { analyser, cleanup } = createAudioAnalyser(track, { fftSize: 512 });
            const samples = new Float32Array(analyser.fftSize);
            readSpeechLevel.current = () => {
                analyser.getFloatTimeDomainData(samples);
                let energy = 0;
                for (let index = 0; index < samples.length; index++) {
                    energy += samples[index] ** 2;
                }
                return Math.sqrt(energy / samples.length);
            };
            return () => {
                readSpeechLevel.current = null;
                void cleanup().catch(() => { });
            };
        } catch {
            return;
        }
    }, [track]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const controller = new AbortController();
        let cancelled = false;
        let player: IkiPlayer | undefined;
        let frame = 0;
        let motion: import('@ikijs/engine').IkiMotion | undefined;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const stage: HTMLElement = stageRef.current ?? canvas;
        const showFallback = () => setReady(false);
        canvas.addEventListener('webglcontextlost', showFallback);
        const followPointer = (event: PointerEvent) => {
            if (reducedMotion.matches) return;
            const bounds = canvas.getBoundingClientRect();
            motion?.setGazeTarget(
                (event.clientX - bounds.left) / bounds.width * 2 - 1,
                1 - (event.clientY - bounds.top) / bounds.height * 2,
            );
        };
        const resetGaze = () => motion?.clearGazeTarget();
        stage.addEventListener('pointermove', followPointer);
        stage.addEventListener('pointerleave', resetGaze);

        async function start(canvas: HTMLCanvasElement) {
            try {
                const [{ IkiMotion, IkiPlayer }, response] = await Promise.all([
                    import('@ikijs/engine'),
                    fetch('/avatars/stella.iki', { signal: controller.signal }),
                ]);
                if (!response.ok) throw new Error('Could not load Stella');
                const model = loadIkiModel(await response.text());
                if (cancelled) return;

                const renderer = new IkiPlayer(canvas);
                player = renderer;
                const result = await renderer.load(model);
                if (cancelled) return;

                if (result.failedTextures.length) throw new Error('Could not load Stella textures');

                const driver = new IkiMotion(
                    model,
                    (id) => renderer.getParameter(id),
                    (id, value) => renderer.setParameter(id, value),
                );
                motion = driver;
                let activeLoop = 'Idle';
                let mouthOpen = 0;
                let previousFrame: number | undefined;
                const tick = (now: number) => {
                    const state = stateRef.current;
                    const elapsed = Math.min(now - (previousFrame ?? now - 16), 50);
                    previousFrame = now;
                    const loop = state === 'listening' ? 'Listening' : state === 'thinking' ? 'Thinking' : 'Idle';
                    if (loop !== activeLoop) {
                        driver.setLoop(loop);
                        activeLoop = loop;
                    }
                    driver.update(now);

                    const level = state === 'speaking' ? readSpeechLevel.current?.() ?? 0 : 0;
                    const speech = Math.max(level - 0.008, 0);
                    const mouth = speech / (speech + 0.045);
                    const responseTime = mouth > mouthOpen ? 24 : 65;
                    mouthOpen += (mouth - mouthOpen) * (1 - Math.exp(-elapsed / responseTime));
                    renderer.setParameter(StandardParameter.MouthOpen, mouthOpen);

                    renderer.renderFrame();
                    frame = requestAnimationFrame(tick);
                };

                frame = requestAnimationFrame(tick);
                setReady(true);
            } catch {
                player?.destroy();
                player = undefined;
                if (!cancelled) showFallback();
            }
        }

        void start(canvas);
        return () => {
            cancelled = true;
            cancelAnimationFrame(frame);
            player?.destroy();
            canvas.removeEventListener('webglcontextlost', showFallback);
            stage.removeEventListener('pointermove', followPointer);
            stage.removeEventListener('pointerleave', resetGaze);
        };
    }, []);

    return (
        <div ref={stageRef} className="relative grid h-[min(320px,45svh)] w-full place-items-center sm:h-[min(480px,55svh)]">
            <canvas
                ref={canvasRef}
                width={960}
                height={960}
                className="aspect-square h-full max-w-full object-contain"
                style={{ visibility: ready ? 'visible' : 'hidden' }}
                role="img"
                aria-label={`Stella, ${state}`}
            />
        </div>
    );
}
