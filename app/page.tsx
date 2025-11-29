"use client";

import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
import { WaitlistHero } from "@/components/waitlist-hero";
import { HeroVideo } from "@/components/hero-video";
import { motion } from "framer-motion";
import { PartnersLogoCloud } from "@/components/partners-logo";

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-start overflow-hidden font-sans px-7 py-24 bg-black">
      <BackgroundRippleEffect />

      {/* HERO SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-[980px] text-center"
      >
        <WaitlistHero />
      </motion.div>

      {/* VIDEO SECTION */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="relative z-10 w-full max-w-[980px] mt-16"
      >
        <div className="rounded-3xl border border-white/10 backdrop-blur-xl p-4 shadow-xl">
          <HeroVideo />
        </div>
      </motion.div>

      {/* PARTNERS LOGO CLOUD – BEST POSITION */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative z-10 w-full max-w-[1100px]"
      >
        <PartnersLogoCloud />
      </motion.div>
    </div>
  );
}
