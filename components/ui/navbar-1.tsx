"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  e.preventDefault();
  const targetId = href === "/" || href === "" ? "home" : href.replace("/", "");
  const element = document.getElementById(targetId);
  if (element) {
    const offset = 100; // Offset for fixed navbar
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  }
};

export function Navbar1() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-4 left-1/2 z-50 w-[92%] max-w-[1200px] -translate-x-1/2 rounded-2xl px-6 py-4 backdrop-blur-xl border transition-all 
        ${
          scrolled
            ? "border-white/10 bg-black/60 shadow-lg shadow-black/30"
            : "border-white/5 bg-black/40"
        }
      `}
    >
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-xl font-semibold text-white tracking-tight">
        𝓢𝓮𝓵𝓯𝓲𝓷
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {["Home", "Features", "Pricing", "Contact"].map((item) => {
            const href = item.toLowerCase() === "home" ? "/" : `/${item.toLowerCase()}`;
            return (
              <a
                href={href}
                onClick={(e) => handleSmoothScroll(e, href)}
                key={item}
                className="relative text-sm text-white/80 hover:text-white transition cursor-pointer"
              >
                {item}
                <motion.span
                  className="absolute left-0 -bottom-1 h-[2px] w-full bg-lime-400 origin-left scale-x-0"
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </a>
            );
          })}
        </div>

        {/* CTA Button */}
        <Link
          href="/waitlist"
          className="hidden md:flex px-6 py-2 rounded-full bg-lime-400 text-black font-medium hover:bg-lime-300 transition"
        >
          Join Waitlist
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="flex md:hidden text-white"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-4 flex flex-col gap-4 md:hidden"
        >
          {["Home", "Features", "Pricing", "Contact"].map((item) => {
            const href = item.toLowerCase() === "home" ? "/" : `/${item.toLowerCase()}`;
            return (
              <a
                href={href}
                onClick={(e) => {
                  handleSmoothScroll(e, href);
                  setOpen(false);
                }}
                key={item}
                className="text-white/80 hover:text-white transition text-base cursor-pointer"
              >
                {item}
              </a>
            );
          })}

          <Link
            href="/waitlist"
            onClick={() => setOpen(false)}
            className="px-6 py-2 mt-2 text-center rounded-full bg-lime-400 text-black font-semibold hover:bg-lime-300 transition"
          >
            Join Waitlist
          </Link>
        </motion.div>
      )}
    </motion.nav>
  );
}
