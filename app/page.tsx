"use client";

import { BeamsBackground } from "@/components/ui/beams-background";
import { LightningGallery } from "@/components/lightning-gallery";
import { PromptGeneratorTutorial } from "@/components/prompt-generator-tutorial";
import { lightningTechniques } from "@/lib/lightning-data";
import { motion } from "motion/react";

export default function Home() {
  return (
    <>
      {/* Section 1: Hero with Animated Beams Background */}
      <BeamsBackground>
        <div className="flex flex-col items-center justify-center gap-6 px-4 text-center">
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-semibold text-white tracking-tighter max-w-5xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            AI Influencer
            <br />
            Lightning Tutorial
          </motion.h1>
          <motion.p
            className="text-lg md:text-2xl lg:text-3xl text-white/70 tracking-tighter max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Master professional lighting techniques with Nano Banana Pro
          </motion.p>
        </div>
      </BeamsBackground>

      {/* Section 2: Lightning Gallery with Example Prompts */}
      <LightningGallery techniques={lightningTechniques} />

      {/* Section 3: Prompt Generator Tutorial */}
      <PromptGeneratorTutorial />
    </>
  );
}
