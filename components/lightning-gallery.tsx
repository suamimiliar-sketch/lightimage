"use client";

import { useState } from "react";
import Image from "next/image";
import { LightningTechnique } from "@/lib/lightning-data";
import { cn } from "@/lib/utils";
import { Check, Copy } from "lucide-react";

interface LightningCardProps {
    technique: LightningTechnique;
    index: number;
    hovered: number | null;
    setHovered: (index: number | null) => void;
}

function LightningCard({ technique, index, hovered, setHovered }: LightningCardProps) {
    const [copied, setCopied] = useState(false);

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(technique.prompt);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy:", err);
        }
    };

    return (
        <div className="flex flex-col gap-4">
            {/* Image Card */}
            <div
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(null)}
                className={cn(
                    "rounded-lg relative bg-gray-100 dark:bg-neutral-900 overflow-hidden h-72 md:h-96 w-full transition-all duration-300 ease-out",
                    hovered !== null && hovered !== index && "blur-sm scale-[0.98]"
                )}
            >
                <Image
                    src={technique.image}
                    alt={technique.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover absolute inset-0"
                    quality={75}
                    loading={index < 3 ? "eager" : "lazy"}
                    placeholder="blur"
                    blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mM8c+Z8PQAHLgLKm7SRPQAAAABJRU5ErkJggg=="
                />

                {/* Technique Title in Top Left */}
                <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/10">
                    <h3 className="text-white font-semibold text-sm md:text-base tracking-tight">
                        {technique.title}
                    </h3>
                </div>

                {/* Hover Overlay */}
                <div
                    className={cn(
                        "absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end py-8 px-6 transition-opacity duration-300",
                        hovered === index ? "opacity-100" : "opacity-0"
                    )}
                >
                    <div className="text-lg md:text-xl font-medium text-white/90">
                        {technique.title}
                    </div>
                </div>
            </div>

            {/* Prompt Panel */}
            <div className="bg-neutral-900/80 backdrop-blur-sm border border-neutral-800 rounded-lg p-4 md:p-6 relative">
                <div className="flex items-start justify-between gap-4 mb-3">
                    <h4 className="text-sm font-semibold text-neutral-300 uppercase tracking-wider">
                        Example Prompt
                    </h4>
                    <button
                        onClick={copyToClipboard}
                        className={cn(
                            "flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200",
                            copied
                                ? "bg-green-500/20 text-green-400 border border-green-500/30"
                                : "bg-neutral-800 hover:bg-neutral-700 text-neutral-300 border border-neutral-700"
                        )}
                        aria-label="Copy prompt to clipboard"
                    >
                        {copied ? (
                            <>
                                <Check className="w-3.5 h-3.5" />
                                Copied!
                            </>
                        ) : (
                            <>
                                <Copy className="w-3.5 h-3.5" />
                                Copy
                            </>
                        )}
                    </button>
                </div>
                <p className="text-sm md:text-base text-neutral-400 leading-relaxed">
                    {technique.prompt}
                </p>
            </div>
        </div>
    );
}

interface LightningGalleryProps {
    techniques: LightningTechnique[];
}

export function LightningGallery({ techniques }: LightningGalleryProps) {
    const [hovered, setHovered] = useState<number | null>(null);

    return (
        <section className="w-full bg-black py-20 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-tight">
                        Lightning Techniques
                    </h2>
                    <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto">
                        Explore professional lighting setups with detailed example prompts
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                    {techniques.map((technique, index) => (
                        <LightningCard
                            key={technique.id}
                            technique={technique}
                            index={index}
                            hovered={hovered}
                            setHovered={setHovered}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
