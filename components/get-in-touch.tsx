"use client";

import { ContactCard } from "@/components/ui/contact-card";
import { MailIcon, PhoneIcon, MapPinIcon, MessageSquare } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function GetInTouch() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitted(true);
    setIsSubmitting(false);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", phone: "", message: "" });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <main className="relative flex size-full min-h-screen w-full items-center justify-center p-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto max-w-5xl w-full"
      >
        <ContactCard
          title="Get in touch"
          description="Have questions about Selfin AI-powered banking? Need help with your account or want to learn more about our services? Fill out the form and we'll get back to you within 1 business day."
          contactInfo={[
            {
              icon: MailIcon,
              label: "Email",
              value: "support@selfin.ai",
            },
            {
              icon: PhoneIcon,
              label: "Phone",
              value: "+1 (555) 123-4567",
            },
            {
              icon: MapPinIcon,
              label: "Address",
              value: "San Francisco, CA",
              className: "md:col-span-2 lg:col-span-1",
            },
          ]}
          className={cn(
            "rounded-2xl border border-[rgba(255,255,255,0.06)]",
            "bg-[rgba(14,14,14,0.72)] backdrop-blur-[8px]",
            "shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
          )}
          formSectionClassName="p-6 md:p-8"
        >
          <form onSubmit={handleSubmit} className="w-full space-y-4">
            <div className="flex flex-col gap-2">
              <Label className="text-[#e6e6e6]">Name</Label>
              <Input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={isSubmitting || isSubmitted}
                className={cn(
                  "border-[rgba(255,255,255,0.04)] bg-[rgba(255,255,255,0.02)]",
                  "text-[#e6e6e6] placeholder:text-[rgba(230,230,230,0.18)]",
                  "focus-visible:border-[rgba(214,255,0,0.7)] focus-visible:ring-[rgba(214,255,0,0.15)]",
                  "disabled:opacity-50 disabled:cursor-not-allowed"
                )}
                placeholder="Your name"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label className="text-[#e6e6e6]">Email</Label>
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={isSubmitting || isSubmitted}
                className={cn(
                  "border-[rgba(255,255,255,0.04)] bg-[rgba(255,255,255,0.02)]",
                  "text-[#e6e6e6] placeholder:text-[rgba(230,230,230,0.18)]",
                  "focus-visible:border-[rgba(214,255,0,0.7)] focus-visible:ring-[rgba(214,255,0,0.15)]",
                  "disabled:opacity-50 disabled:cursor-not-allowed"
                )}
                placeholder="your.email@example.com"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label className="text-[#e6e6e6]">Phone</Label>
              <Input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                disabled={isSubmitting || isSubmitted}
                className={cn(
                  "border-[rgba(255,255,255,0.04)] bg-[rgba(255,255,255,0.02)]",
                  "text-[#e6e6e6] placeholder:text-[rgba(230,230,230,0.18)]",
                  "focus-visible:border-[rgba(214,255,0,0.7)] focus-visible:ring-[rgba(214,255,0,0.15)]",
                  "disabled:opacity-50 disabled:cursor-not-allowed"
                )}
                placeholder="+1 (555) 000-0000"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label className="text-[#e6e6e6]">Message</Label>
              <Textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                disabled={isSubmitting || isSubmitted}
                rows={4}
                className={cn(
                  "border-[rgba(255,255,255,0.04)] bg-[rgba(255,255,255,0.02)]",
                  "text-[#e6e6e6] placeholder:text-[rgba(230,230,230,0.18)]",
                  "focus-visible:border-[rgba(214,255,0,0.7)] focus-visible:ring-[rgba(214,255,0,0.15)]",
                  "disabled:opacity-50 disabled:cursor-not-allowed",
                  "resize-none"
                )}
                placeholder="Tell us how we can help..."
              />
            </div>

            <motion.div
              whileHover={!isSubmitting && !isSubmitted ? { 
                y: -2,
                scale: 1.01,
              } : {}}
              whileTap={!isSubmitting && !isSubmitted ? { 
                scale: 0.98 
              } : {}}
            >
              <Button
                type="submit"
                disabled={isSubmitting || isSubmitted}
                className={cn(
                  "w-full h-11 rounded-lg font-semibold",
                  "bg-gradient-to-r from-[#d6ff00] to-[rgba(214,255,0,0.86)]",
                  "text-[#0b0b0b] shadow-[0_8px_28px_rgba(214,255,0,0.12)]",
                  "hover:shadow-[0_16px_40px_rgba(214,255,0,0.25)]",
                  "disabled:bg-[rgba(255,255,255,0.03)] disabled:text-[rgba(230,230,230,0.36)]",
                  "disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:scale-100",
                  "transition-all duration-200"
                )}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="h-4 w-4 border-2 border-[#0b0b0b] border-t-transparent rounded-full"
                    />
                    Sending...
                  </span>
                ) : isSubmitted ? (
                  <span className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" />
                    Message Sent!
                  </span>
                ) : (
                  "Send Message"
                )}
              </Button>
            </motion.div>

            {isSubmitted && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-center text-[rgba(230,230,230,0.55)]"
              >
                Thanks for reaching out! We&apos;ll get back to you soon.
              </motion.p>
            )}
          </form>
        </ContactCard>
      </motion.div>
    </main>
  );
}

