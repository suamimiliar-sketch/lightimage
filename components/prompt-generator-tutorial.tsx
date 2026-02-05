"use client";

import { ArrowRight, Upload, Wand2, FileJson } from "lucide-react";

export function PromptGeneratorTutorial() {
    return (
        <section className="w-full bg-gradient-to-b from-black to-neutral-950 py-20 px-4 md:px-8">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-tight">
                        Prompt Generator
                    </h2>
                    <p className="text-lg md:text-xl text-neutral-400 max-w-3xl mx-auto mb-8">
                        Learn how to use our Gemini-powered Lightning Prompt Generator to create professional
                        lighting prompts for your AI influencer videos with Nano Banana Pro
                    </p>
                    <a
                        href="https://gemini.google.com/gem/1-ryZ-eY7bdqcFchlPLWuWQUCRX41SxkE?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200 transform hover:scale-105"
                    >
                        Open Prompt Generator
                        <ArrowRight className="w-5 h-5" />
                    </a>
                </div>

                {/* How It Works */}
                <div className="bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 rounded-2xl p-8 md:p-12 mb-12">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
                        How It Works
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Step 1 */}
                        <div className="flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-4">
                                <Upload className="w-8 h-8 text-white" />
                            </div>
                            <div className="w-8 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 mb-4 md:hidden" />
                            <h4 className="text-xl font-semibold text-white mb-3">
                                1. Upload Image
                            </h4>
                            <p className="text-neutral-400 leading-relaxed">
                                Upload your reference image showing the desired lighting setup or style you want to replicate
                            </p>
                        </div>

                        {/* Arrow */}
                        <div className="hidden md:flex items-center justify-center">
                            <ArrowRight className="w-8 h-8 text-neutral-600" />
                        </div>

                        {/* Step 2 */}
                        <div className="flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-4">
                                <Wand2 className="w-8 h-8 text-white" />
                            </div>
                            <div className="w-8 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 mb-4 md:hidden" />
                            <h4 className="text-xl font-semibold text-white mb-3">
                                2. Describe Technique
                            </h4>
                            <p className="text-neutral-400 leading-relaxed">
                                Provide instructions about the lighting technique you want to apply (e.g., "Rembrandt lighting from left")
                            </p>
                        </div>

                        {/* Arrow */}
                        <div className="hidden md:flex items-center justify-center">
                            <ArrowRight className="w-8 h-8 text-neutral-600" />
                        </div>

                        {/* Step 3 */}
                        <div className="flex flex-col items-center text-center">
                            <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl flex items-center justify-center mb-4">
                                <FileJson className="w-8 h-8 text-white" />
                            </div>
                            <h4 className="text-xl font-semibold text-white mb-3">
                                3. Get JSON Prompt
                            </h4>
                            <p className="text-neutral-400 leading-relaxed">
                                Receive a detailed JSON prompt optimized for Nano Banana Pro to generate your AI influencer video
                            </p>
                        </div>
                    </div>
                </div>

                {/* What You'll Get */}
                <div className="bg-neutral-900/30 border border-neutral-800 rounded-2xl p-8 md:p-10">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
                        What You'll Get
                    </h3>
                    <div className="space-y-4">
                        <div className="flex items-start gap-4">
                            <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-2 flex-shrink-0" />
                            <div>
                                <h4 className="text-lg font-semibold text-white mb-1">Detailed Lighting Instructions</h4>
                                <p className="text-neutral-400">
                                    Precise descriptions of light placement, intensity, and quality for your scene
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mt-2 flex-shrink-0" />
                            <div>
                                <h4 className="text-lg font-semibold text-white mb-1">Camera Settings</h4>
                                <p className="text-neutral-400">
                                    Optimal camera parameters including focal length, aperture, and ISO values
                                </p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-2 h-2 bg-gradient-to-r from-pink-500 to-red-500 rounded-full mt-2 flex-shrink-0" />
                            <div>
                                <h4 className="text-lg font-semibold text-white mb-1">Scene Composition</h4>
                                <p className="text-neutral-400">
                                    Complete JSON-formatted prompt ready to use with Nano Banana Pro
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Technology Stack */}
                <div className="mt-12 text-center">
                    <p className="text-sm text-neutral-500 mb-4">Powered by</p>
                    <div className="flex flex-wrap items-center justify-center gap-8">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-sm">G</span>
                            </div>
                            <span className="text-neutral-400 font-medium">Gemini AI</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-sm">NB</span>
                            </div>
                            <span className="text-neutral-400 font-medium">Nano Banana Pro</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
