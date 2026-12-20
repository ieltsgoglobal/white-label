"use client";

import { type ReactNode, useEffect, useRef } from "react";
import type Highlighter from "web-highlighter";

const SCOPE_ATTRIBUTE = "data-highlight-scope";
const OBSERVED_ATTRIBUTES = [SCOPE_ATTRIBUTE, "data-highlight-version"];
const HIGHLIGHT_OPTIONS = {
    exceptSelectors: ["input", "textarea", "select", "button", "a", ".tabular-nums"],
    style: { className: ["bg-yellow-200", "text-slate-950", "cursor-pointer"] },
};

type Source = ReturnType<Highlighter["fromRange"]>;

function restoreHighlights(highlighter: Highlighter, key: string, memory: Map<string, Source[]>) {
    try {
        const sources: Source[] = memory.get(key) ?? JSON.parse(sessionStorage.getItem(key) ?? "[]");
        for (const { id, startMeta, endMeta, text } of sources) {
            highlighter.fromStore(startMeta, endMeta, text, id);
        }
    } catch {
        // Ignore invalid or unavailable session data.
    }
}

function saveHighlights(highlighter: Highlighter, key: string, memory: Map<string, Source[]>) {
    const sources = highlighter.cache.getAll();
    memory.set(key, sources);
    try {
        sessionStorage.setItem(key, JSON.stringify(sources));
    } catch {
        // Keep the in-memory copy when storage is unavailable.
    }
}

export default function ListeningLayout({ children }: { children: ReactNode }) {
    const root = useRef<HTMLDivElement>(null);
    const saved = useRef(new Map<string, Source[]>());

    useEffect(() => {
        const container = root.current;
        if (!container) return;

        const lifecycle = new AbortController();

        void import("web-highlighter").then(({ default: WebHighlighter }) => {
            if (lifecycle.signal.aborted) return;

            let active: { scope: HTMLElement; version: string; highlighter: Highlighter } | undefined;

            const syncScope = () => {
                const scope = container.querySelector<HTMLElement>(`[${SCOPE_ATTRIBUTE}]`);
                const version = `${scope?.dataset.highlightScope}:${scope?.dataset.highlightVersion}`;
                if (scope === active?.scope && version === active?.version) return;

                active?.highlighter.dispose();
                active = undefined;
                const key = scope?.dataset.highlightScope;
                if (!scope || !key) return;
                const highlighter = new WebHighlighter({ ...HIGHLIGHT_OPTIONS, $root: scope });
                restoreHighlights(highlighter, key, saved.current);
                const save = () => saveHighlights(highlighter, key, saved.current);
                highlighter.on(WebHighlighter.event.CREATE, save);
                highlighter.on(WebHighlighter.event.CLICK, ({ id }) => {
                    highlighter.remove(id);
                    save();
                });
                highlighter.run();
                active = { scope, version, highlighter };
            };

            syncScope();
            const observer = new MutationObserver(syncScope);
            observer.observe(container, { childList: true, subtree: true, attributeFilter: OBSERVED_ATTRIBUTES });
            lifecycle.signal.addEventListener("abort", () => {
                observer.disconnect();
                active?.highlighter.dispose();
            }, { once: true });
        });

        return () => lifecycle.abort();
    }, []);

    return <div ref={root}>{children}</div>;
}
