'use client';

import React from 'react';
import { motion } from 'motion/react';
import SectionHeading from '@/components/SectionHeading';
import FadeIn from '@/components/FadeIn';

interface WorkflowStep {
  number: string;
  title: string;
  description: string;
}

const Workflow: React.FC = () => {
  const steps: WorkflowStep[] = [
    {
      number: '01',
      title: 'Secure upload to R2',
      description:
        'Drag and drop videos, images, or PDFs. Uploads are encrypted and stored directly in secure Cloudflare R2 object storage.',
    },
    {
      number: '02',
      title: 'Organize into nested folders',
      description:
        'Create directories, move items, and rename assets dynamically. Structure your files in a clean, clutter-free grid.',
    },
    {
      number: '03',
      title: 'Starred lists & smart sharing',
      description:
        'Instantly star key assets, view recent uploads, or securely collaborate by generating share links for your team.',
    },
  ];

  return (
    <div>
      <SectionHeading
        badge="Workflow"
        title="Organize files effortlessly"
        description="Discover how to simplify cloud backups, directory organization, and secure sharing in one sleek, unified interface."
        align="center"
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 py-16">
        <FadeIn direction="right" delay={0.15}>
          <div className="w-full flex flex-col items-center lg:items-start text-left gap-8 max-w-xl mx-auto lg:ml-auto">
            <h2 className="text-xl md:text-3xl font-semibold tracking-tight text-foreground leading-tight">
              Streamline your
              <span className="text-primary ml-2">drive</span>
            </h2>

            <div className="flex flex-col gap-6 w-full py-4 md:py-0">
              {steps.map((step, index) => (
                <motion.div
                  key={index}
                  whileHover={{ x: 6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className="group flex gap-4 py-2 md:p-4 rounded-2xl"
                >
                  <div className="size-10 shrink-0 rounded-sm bg-muted flex items-center justify-center text-lg font-semibold text-muted-foreground">
                    {step.number}
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-base md:text-xl font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-xs md:text-base font-medium text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn direction="left" delay={0.15}>
          <div className="w-full flex justify-center items-center">
            <div className="p-4 rounded-3xl border border-border bg-linear-to-b from-card/60 to-card/20 shadow-2xl backdrop-blur-md flex items-center justify-center transition-all duration-300 hover:border-primary/20">
              <img
                src="/feature/image4.png"
                alt="Workflow preview"
                className="object-cover w-[350px] border border-border rounded-2xl shadow-sm transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default Workflow;

const WorkflowWireframe: React.FC = () => {
  const pathLeftToMiddle = 'M 150 117.5 L 150 187.5';
  const pathMiddleToRight = 'M 150 262.5 L 150 335';

  return (
    <div className="w-full max-w-[420px] min-h-[500px] bg-linear-to-b from-card to-muted/50 border border-border rounded-3xl p-3 shadow-xs relative overflow-hidden select-none mx-auto transition-colors duration-350">
      <style>{`
        @keyframes flowDash { to { stroke-dashoffset: -20; } }
        .animate-flow-dash-slow { animation: flowDash 2.4s linear infinite; }
      `}</style>

      <svg
        className="absolute inset-0 -z-10 h-full w-full stroke-primary/10 dark:stroke-primary/15 mask-[radial-gradient(100%_100%_at_top_right,white,transparent)]"
        aria-hidden="true"
      >
        <defs>
          <pattern id="grid-pattern" width={18} height={18} patternUnits="userSpaceOnUse" x="-1" y="-1">
            <path d="M.5 18V.5H18" fill="none" strokeDasharray="3 3" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-pattern)" />
      </svg>

      <div className="w-full h-full relative bg-card/30 border border-border rounded-2xl overflow-hidden shadow-2xs">
        <div className="absolute inset-0 bg-radial-[circle_at_center,rgba(124,58,237,0.06),transparent_70%] dark:bg-radial-[circle_at_center,rgba(124,58,237,0.09),transparent_65%] pointer-events-none z-0" />

        <svg viewBox="0 0 300 450" width="100%" height="100%" className="absolute inset-0 pointer-events-none z-10 overflow-visible">
          <defs>
            <filter id="primary-glow" x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur stdDeviation="5.5" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <g fill="none">
            <path d={pathLeftToMiddle} stroke="var(--primary)" strokeWidth="5" filter="url(#primary-glow)" className="opacity-15 dark:opacity-20" />
            <path d={pathMiddleToRight} stroke="var(--primary)" strokeWidth="5" filter="url(#primary-glow)" className="opacity-15 dark:opacity-20" />
            <path d={pathLeftToMiddle} stroke="var(--primary)" strokeWidth="2" strokeDasharray="5 9" className="animate-flow-dash-slow opacity-60 dark:opacity-75" />
            <path d={pathMiddleToRight} stroke="var(--primary)" strokeWidth="2" strokeDasharray="5 9" className="animate-flow-dash-slow opacity-60 dark:opacity-75" />
            {[117.5, 187.5, 262.5, 335].map((cy) => (
              <circle key={cy} cx="150" cy={cy} r="4.5" fill="var(--card)" stroke="var(--primary)" strokeWidth="2.5" className="shadow-sm" />
            ))}
          </g>
        </svg>

        <motion.div
          className="absolute left-[50%] top-[15.5%] -translate-x-1/2 -translate-y-1/2 w-[145px] flex flex-col items-center gap-1.5 p-3 rounded-2xl border-dashed border bg-primary text-primary-foreground border-primary-foreground/20 z-20"
          animate={{ boxShadow: ['0 2px 8px 0px rgba(124,58,237,0.06)', '0 4px 20px 2px rgba(124,58,237,0.18)', '0 2px 8px 0px rgba(124,58,237,0.06)'], scale: [1, 1.02, 1] }}
          transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
        >
          <div className="text-center">
            <h4 className="text-[11px] font-semibold text-primary-foreground tracking-tight leading-none">Client App</h4>
            <span className="text-[9px] text-primary-foreground/80 font-medium mt-0.5 block">Active SDK Tunnel</span>
          </div>
          <div className="mt-1 flex items-center justify-center px-2 py-0.5 rounded-md bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground">
            <span className="text-[8px] text-primary-foreground font-bold tracking-tight">Active Tunnel</span>
          </div>
        </motion.div>

        <motion.div
          className="absolute left-[50%] top-[50%] -translate-x-1/2 -translate-y-1/2 w-[175px] flex items-center gap-2.5 p-2 rounded-xl border-dashed border bg-primary text-primary-foreground border-primary-foreground/20 z-20"
          animate={{ boxShadow: ['0 2px 8px 0px rgba(124,58,237,0.06)', '0 4px 16px 2px rgba(124,58,237,0.15)', '0 2px 8px 0px rgba(124,58,237,0.06)'] }}
          transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut', delay: 0.7 }}
        >
          <div className="flex flex-col min-w-0">
            <h4 className="text-[10px] font-semibold text-primary-foreground leading-none">Presigned URL Auth</h4>
            <p className="text-[8px] text-primary-foreground/80 font-medium truncate mt-0.5">Secure key handshake</p>
          </div>
        </motion.div>

        <motion.div
          className="absolute left-[50%] top-[84.4%] -translate-x-1/2 -translate-y-1/2 w-[145px] flex flex-col items-center gap-1.5 p-3 rounded-2xl border-dashed border bg-primary text-primary-foreground border-primary-foreground/20 z-20"
          animate={{ boxShadow: ['0 2px 8px 0px rgba(124,58,237,0.08)', '0 4px 20px 2px rgba(124,58,237,0.22)', '0 2px 8px 0px rgba(124,58,237,0.08)'], scale: [1, 1.02, 1] }}
          transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut', delay: 1.4 }}
        >
          <div className="text-center">
            <h4 className="text-[11px] font-semibold text-primary-foreground tracking-tight leading-none">Cloudflare R2</h4>
            <span className="text-[9px] text-primary-foreground/80 font-medium mt-0.5 block">Object Storage</span>
          </div>
          <div className="mt-1 flex items-center justify-center px-2 py-0.5 rounded-md bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground">
            <span className="text-[8px] text-primary-foreground font-bold tracking-tight">Bucket Ready</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
