"use client";

import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
import { WaitlistHero } from "@/components/waitlist-hero";
import { HeroVideo } from "@/components/hero-video";
import { motion } from "framer-motion";
import { PartnersLogoCloud } from "@/components/partners-logo";
import Feature from "@/components/feature";
import { Navbar1 } from "@/components/ui/navbar-1";
import { GetInTouch } from "@/components/get-in-touch";
import FooterSection from "@/components/footer-section";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden font-sans bg-black px-7 pt-10 pb-5">
      <BackgroundRippleEffect />

      {/* NAVBAR — FULL WIDTH, FIXED SPACING */}
      <div className="relative z-20 w-full max-w-[1200px] mx-auto">
        <Navbar1 />
      </div>

      {/* HERO SECTION — CENTERED */}
      <motion.div
        id="home"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 w-full max-w-[980px] mx-auto mt-40 text-center scroll-mt-24"
      >
        <WaitlistHero />
      </motion.div>

      {/* VIDEO SECTION */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="relative z-10 w-full max-w-[980px] mx-auto mt-16"
      >
        <div className="rounded-3xl border border-white/10 backdrop-blur-xl p-4 shadow-xl">
          <HeroVideo />
        </div>
      </motion.div>

      {/* PARTNERS LOGO CLOUD */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative z-10 w-full max-w-[1100px] mx-auto mt-20"
      >
        <PartnersLogoCloud />
      </motion.div>

      {/* FEATURE SECTION */}
      <motion.div
          id="features"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="relative z-10 w-full max-w-[1100px] mx-auto mt-20 scroll-mt-24"
        >
          <Feature />
        </motion.div>

        {/* PRICING SECTION - Placeholder */}
        <motion.div
          id="pricing"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.38 }}
          className="relative z-10 w-full max-w-[1100px] mx-auto mt-20 scroll-mt-24"
        >
          {/* Pricing content will be added here */}
        </motion.div>

        {/* CONTACT SECTION */}
<motion.div
  id="contact"
  initial={{ opacity: 0, y: 15 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, delay: 0.4 }}
  className="relative z-10 w-full max-w-[1100px] mx-auto mt-10 pb-10 scroll-mt-24"
>
  <GetInTouch />
</motion.div>

      {/* FOOTER SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.45 }}
        className="relative z-10 w-full max-w-[1100px] mx-auto mt-20"
      >
        <FooterSection />
      </motion.div>
    </div>
  );
}
