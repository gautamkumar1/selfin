"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function WaitlistHero() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || isSubmitting) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  return (
    <>
      {/* Badge */}
      <motion.div 
        initial={{ opacity: 0, y: -10, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ 
          duration: 0.5, 
          ease: [0.4, 0, 0.2, 1],
          delay: 0.1
        }}
        whileHover={{ 
          scale: 1.05,
          borderColor: "rgba(214,255,0,0.35)",
          backgroundColor: "rgba(214,255,0,0.08)",
          boxShadow: "0 4px 16px rgba(214,255,0,0.15)",
        }}
        className="mb-3 inline-flex items-center gap-2 rounded-full border border-[rgba(214,255,0,0.18)] bg-[rgba(214,255,0,0.04)] px-[10px] py-1.5 cursor-pointer"
      >
        <motion.img 
          src="https://selfin.app/yc-logo.png" 
          alt="Y Combinator" 
          className="h-3.5 w-3.5"
          animate={{ 
            rotate: [0, 5, -5, 0],
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            repeatDelay: 3,
            ease: "easeInOut"
          }}
        />
        <motion.span 
          className="text-[11px] leading-4 text-[#d6ff00]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Backed by Y Combinator
        </motion.span>
      </motion.div>

      {/* Headline */}
      <h1
        className="mx-auto mb-3 max-w-[680px] text-[40px] font-bold leading-[48px] tracking-[-0.02em] text-[#e6e6e6]"
        style={{ fontFamily: "'Helvetica Neue', Poppins, Inter, sans-serif" }}
      >
        Building the first AI bank
      </h1>

      {/* Subtitle */}
      <p
        className="mx-auto mb-5 text-base font-normal leading-6 text-[rgba(230,230,230,0.55)]"
        style={{ fontFamily: "Inter, system-ui" }}
      >
        discover the future of banking
      </p>

      {/* Description */}
      <p
        className="mx-auto mb-8 max-w-[760px] text-base font-normal leading-6 text-[rgba(230,230,230,0.55)]"
        style={{ fontFamily: "Inter, system-ui" }}
      >
        Selfin is building the first AI Bank. Manage all your financial
        products from one place while AI optimizes your finances automatically.
      </p>

      {/* Input + Button */}
      <form
        onSubmit={handleSubmit}
        className="mx-auto mb-6 flex max-w-[620px] flex-col gap-3 sm:flex-row"
      >
        <div className="relative flex-1">
          <motion.input
            whileFocus={{
              borderColor: "rgba(214,255,0,0.7)",
              boxShadow: "0 6px 28px rgba(214,255,0,0.15)",
            }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
            disabled={isSubmitting || isSubmitted}
            className={cn(
              "h-11 w-full rounded-lg border border-[rgba(214,255,0,0.25)] bg-[rgba(255,255,255,0.02)]",
              "px-3.5 py-2.5 text-base text-[#e6e6e6]",
              "placeholder:text-[rgba(230,230,230,0.18)]",
              "focus:outline-none focus:ring-0",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              "transition-all duration-200"
            )}
          />
        </div>

        {/* Button */}
        <motion.button
          whileHover={{ 
            y: -4,
            scale: 1.02,
            boxShadow: "0 16px 40px rgba(214,255,0,0.25)",
          }}
          whileTap={{ 
            y: -1,
            scale: 0.98,
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 0.3,
            ease: [0.4, 0, 0.2, 1],
          }}
          type="submit"
          disabled={isSubmitting || isSubmitted}
          className={cn(
            "h-11 rounded-[10px] bg-gradient-to-r from-[#d6ff00] to-[rgba(214,255,0,0.86)] px-5 font-bold text-[#0b0b0b]",
            "shadow-[0_8px_28px_rgba(214,255,0,0.12)]",
            "disabled:bg-[rgba(255,255,255,0.03)] disabled:text-[rgba(230,230,230,0.36)] disabled:cursor-not-allowed",
            "disabled:hover:translate-y-0 disabled:hover:scale-100 min-w-[140px]"
          )}
        >
          {isSubmitting ? "Joining..." : isSubmitted ? "Joined!" : "Join waitlist"}
        </motion.button>
      </form>

      {isSubmitted && (
        <p className="mb-6 text-sm leading-5 text-[rgba(230,230,230,0.55)]">
          Thanks for joining! We&apos;ll notify you when we launch.
        </p>
      )}

      {/* Avatars */}
      <div className="mb-6 flex items-center justify-center gap-3">
        <div className="flex -space-x-3">
          {[
            { seed: "male1" },
            { seed: "female1" },
            { seed: "male2" },
            { seed: "female2" },
            { seed: "male3" },
          ].map((avatar, i) => (
            <img
              key={i}
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${avatar.seed}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`}
              className="h-8 w-8 rounded-full border-2 border-[rgba(14,14,14,0.9)] shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
            />
          ))}
        </div>
        <span className="ml-3 text-[13px] leading-5 text-[rgba(230,230,230,0.36)]">
          Join 1,234 others on the waitlist
        </span>
      </div>

      <p className="text-[11px] leading-4 text-[rgba(230,230,230,0.36)]">
        By joining, you agree to receive updates about Selfin.
      </p>
    </>
  );
}
