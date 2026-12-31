"use client";

import { useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { quotes } from "@/data/quotes";
import { cn } from "@/lib/utils";

// Picked once per page load, so every refresh starts on a random quote
const initialIndex = Math.floor(Math.random() * quotes.length);
const subscribe = () => () => { };

export function Quote({ className }: { className?: string }) {
    // null on the server, so the random pick never causes a hydration mismatch
    const loadedIndex = useSyncExternalStore<number | null>(
        subscribe,
        () => initialIndex,
        () => null
    );
    const [clickedIndex, setClickedIndex] = useState<number | null>(null);
    const reduceMotion = useReducedMotion();

    const index = clickedIndex ?? loadedIndex;

    const showAnother = () => {
        // Random step from the current quote, so it never repeats back to back
        const step = 1 + Math.floor(Math.random() * (quotes.length - 1));
        setClickedIndex(((index ?? 0) + step) % quotes.length);
    };

    // Old quote drifts up and out, new one rises into place
    const offset = (y: number) => ({
        opacity: 0,
        y: reduceMotion ? 0 : y,
        filter: reduceMotion ? "blur(0px)" : "blur(3px)",
    });

    return (
        <div className={cn("text-center select-none", className)}>
            <blockquote className="space-y-2">
                <button
                    type="button"
                    onClick={showAnother}
                    className="grid w-full cursor-pointer items-center text-2xl sm:text-3xl font-[family-name:var(--font-cormorant)] leading-relaxed tracking-wide text-foreground/90"
                >
                    {/* Invisible copies reserve the tallest height, so the footer never jumps */}
                    {quotes.map((quote) => (
                        <span key={quote} aria-hidden className="invisible col-start-1 row-start-1">
                            {quote}
                        </span>
                    ))}

                    {/* One quote at a time, so the two never overlap */}
                    <AnimatePresence mode="wait">
                        {index !== null && (
                            <motion.span
                                key={index}
                                initial={offset(10)}
                                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                exit={offset(-10)}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                                className="col-start-1 row-start-1"
                            >
                                {quotes[index]}
                            </motion.span>
                        )}
                    </AnimatePresence>
                </button>
                <cite className="block text-[11px] tracking-widest text-muted-foreground/60 not-italic font-medium">
                    Swami Vivekananda
                </cite>
            </blockquote>
        </div>
    );
}
