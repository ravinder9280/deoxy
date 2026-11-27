'use client';

import React from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import SectionHeading from '@/components/SectionHeading';
import FadeIn from '@/components/FadeIn';
import CountUp from '@/components/CountUp';
import { Button } from '@/components/ui/button';
import { ShieldCheck, Zap, Layers, ArrowRight } from 'lucide-react';

interface ValueItem {
  title: string;
  description: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
}

const values: ValueItem[] = [
  {
    badge: 'Speed First',
    title: 'Zero-Friction Transfers',
    description:
      'Direct-to-edge uploads bypass heavy middleman servers so your teams spend less time waiting and more time shipping.',
    icon: Zap,
  },
  {
    badge: 'Privacy & Trust',
    title: 'Security by Default',
    description:
      'Every asset is encrypted in transit and protected by fine-grained access controls and short-lived presigned links.',
    icon: ShieldCheck,
  },
  {
    badge: 'Clarity',
    title: 'Built Without Bloat',
    description:
      'Nested folders, instant previews, and clean sharing workflows—without the enterprise clutter you never asked for.',
    icon: Layers,
  },
];

const stats = [
  { value: 99.9, suffix: '%', label: 'Uptime SLA' },
  { value: 50, suffix: 'ms', label: 'Global Edge Latency' },
  { value: 10, suffix: 'x', label: 'Faster Direct Uploads' },
];

const AboutUs: React.FC = () => {
  return (
    <div className="space-y-16">
      <SectionHeading
        badge="About Us"
        title="Simple cloud storage, built for speed."
        description="We believe managing files shouldn't require navigating bloated enterprise dashboards. Deoxy gives creators and teams a fast, private home for every asset."
        align="center"
      />

        <FadeIn direction="up" delay={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {values.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group relative flex flex-col items-start p-8 border rounded-3xl bg-card border-border  transition-all duration-300 shadow-xs  select-none"
              >
                {/* <span className="text-[10px] uppercase tracking-wider font-extrabold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full mb-5 border border-primary/15">
                  {item.badge}
                </span> */}
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6  transition-colors">
                  <Icon className="size-8" />
                </div>
                <h3 className="text-lg font-bold text-card-foreground tracking-tight leading-tight  transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-sm font-medium text-muted-foreground mt-2.5 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </FadeIn>

      <FadeIn direction="up">
        <div className="rounded-3xl border border-border bg-card p-8 md:p-12 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
              Our Mission
            </span>
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-card-foreground leading-snug">
              Giving teams full control over their files without the chaos.
            </h3>
            <p className="text-sm md:text-base font-medium text-muted-foreground leading-relaxed">
              Modern creative and engineering workflows generate thousands of
              videos, documents, designs, and archives. Deoxy pairs direct
              object storage with a calm, responsive interface so everything
              stays organized, previewable, and ready to share in seconds.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link href="/features">
                <Button variant="cta" className="h-11 px-6 text-sm md:text-base">
                  Explore Features
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="ctaSecondary"
                  className="h-11 px-5 text-sm md:text-base"
                >
                  <span>Contact Us</span>
                  <span className="bg-background flex items-center justify-center rounded-full w-7 h-7 ml-1 shadow-sm">
                    <ArrowRight className="size-3.5 text-foreground" />
                  </span>
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border bg-muted/50 p-5 flex items-center justify-between"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  {stat.label}
                </span>
                <span className="text-2xl md:text-3xl font-extrabold tracking-tight text-foreground">
                  <CountUp to={stat.value} duration={1.2} />
                  {stat.suffix}
                </span>
              </div>
            ))}
    
          </div>
        </div>
      </FadeIn>

    </div>
  );
};

export default AboutUs;

