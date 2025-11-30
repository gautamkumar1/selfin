"use client";

import * as React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { BentoGridShowcase } from "@/components/ui/bento-product-features";

import {
  IconShield,
  IconTrendingUp,
  IconWallet,
  IconCommand,
  IconPlus,
  IconSettings,
} from "@tabler/icons-react";

// ---------------- AI Integration Card ----------------

const AIIntegrationCard = () => (
  <Card className="flex h-full flex-col">
    <CardHeader>
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/5">
        <IconSettings className="h-6 w-6 text-white/80" />
      </div>
      <CardTitle>AI Financial Assistant</CardTitle>
      <CardDescription>
        Your intelligent banking companion powered by advanced AI. Get personalized
        financial insights, smart budgeting recommendations, and proactive fraud
        detection—all in real-time.
      </CardDescription>
    </CardHeader>

    <CardFooter className="mt-auto flex items-center justify-between">
      <Button variant="outline" size="sm" className="border-white/10">
        <IconSettings className="mr-2 h-4 w-4 text-white/70" />
        Configure
      </Button>

      <Switch
        className="data-[state=checked]:bg-green-500"
        aria-label="Toggle AI assistant"
      />
    </CardFooter>
  </Card>
);

// ---------------- Security Trackers Card ----------------

const SecurityTrackersCard = () => (
  <Card className="h-full">
    <CardContent className="flex h-full flex-col justify-between p-6">
      <div>
        <CardTitle className="text-base font-medium">Security Features Active</CardTitle>
        <CardDescription>05 Active Protections</CardDescription>
      </div>

      <div className="flex -space-x-2 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/5 ring-2 ring-background"
          >
            <IconShield className="h-4 w-4 text-green-400" />
          </div>
        ))}
      </div>
    </CardContent>
  </Card>
);

// ---------------- Savings Card ----------------

const SavingsCard = () => (
  <Card className="h-full">
    <CardContent className="flex h-full flex-col justify-between p-6">
      <div className="flex items-start justify-between">
        <div>
          <CardTitle className="text-base font-medium">Smart Savings</CardTitle>
          <CardDescription>AI-Powered Analytics</CardDescription>
        </div>

        <Badge variant="outline" className="border-white/20 text-white/70">
          +24% Growth
        </Badge>
      </div>

      <div>
        <span className="text-6xl font-bold text-white/90">$12.4K</span>
      </div>

      <div className="flex justify-between text-xs text-muted-foreground">
        <span>This Month</span>
        <span>Auto-Saved</span>
      </div>
    </CardContent>
  </Card>
);

// ---------------- Performance Card ----------------

const PerformanceCard = () => (
  <Card className="relative h-full w-full overflow-hidden">
    <div
      className="absolute inset-0 opacity-10"
      style={{
        backgroundImage:
          "radial-gradient(hsl(var(--foreground)) 1px, transparent 1px)",
        backgroundSize: "16px 16px",
      }}
    />

    <CardContent className="relative z-10 flex h-full items-center justify-center p-6">
      <div className="text-center">
        <IconTrendingUp className="h-12 w-12 mx-auto mb-3 text-white/70" />
        <span className="text-6xl font-bold text-white/90">98%</span>
        <p className="text-sm text-muted-foreground mt-2">Uptime</p>
      </div>
    </CardContent>
  </Card>
);

// ---------------- Instant Payments ----------------

const InstantPaymentsCard = () => (
  <Card className="h-full">
    <CardContent className="flex h-full flex-col justify-end p-6">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white/5">
        <IconWallet className="h-5 w-5 text-white/80" />
      </div>

      <CardTitle className="text-base font-medium">Instant Payments</CardTitle>
      <CardDescription>
        Send and receive money instantly with zero fees. Powered by blockchain
        technology for secure, lightning-fast transactions.
      </CardDescription>
    </CardContent>
  </Card>
);

// ---------------- Quick Actions Card ----------------

const QuickActionsCard = () => (
  <Card className="h-full">
    <CardContent className="flex h-full flex-wrap items-center justify-between gap-4 p-6">
      <div>
        <CardTitle className="text-base font-medium">Quick Actions</CardTitle>
        <CardDescription>
          Faster way to access your most-used banking features.
        </CardDescription>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-white/5">
          <IconCommand className="h-3 w-3 text-white/60" />
        </div>

        <IconPlus className="h-3 w-3 text-white/50" />

        <div className="flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-white/5">
          <IconWallet className="h-3 w-3 text-white/60" />
        </div>
      </div>
    </CardContent>
  </Card>
);

// ---------------- Main Component ----------------

export default function Feature() {
  return (
    <div className="w-full p-4 md:p-10">
      <div className="mb-8">
        <h1 className="text-center text-4xl font-bold tracking-tight">
          AI-First Banking Platform
        </h1>

        <p className="text-center text-lg text-muted-foreground">
          Experience the future of banking with intelligent features
          <br />
          designed to simplify and secure your financial life
        </p>
      </div>

      <BentoGridShowcase
        integration={<AIIntegrationCard />}
        trackers={<SecurityTrackersCard />}
        statistic={<PerformanceCard />}
        focus={<SavingsCard />}
        productivity={<InstantPaymentsCard />}
        shortcuts={<QuickActionsCard />}
      />
    </div>
  );
}
