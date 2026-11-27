'use client';

import React from 'react';
import SectionHeading from '@/components/SectionHeading';
import FadeIn from '@/components/FadeIn';
import BrandButton from '@/components/BrandButton';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

const PdfIcon = () => (
  <svg viewBox="0 0 24 24" className="size-6 text-red-500 dark:text-red-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <path d="M9 15h3a1.5 1.5 0 0 0 0-3H9v6" />
  </svg>
);

const VideoIcon = () => (
  <svg viewBox="0 0 24 24" className="size-6 text-indigo-500 dark:text-indigo-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <polygon points="10 11 15 13.5 10 16 10 11" fill="currentColor" />
  </svg>
);

const ImageIcon = () => (
  <svg viewBox="0 0 24 24" className="size-6 text-emerald-500 dark:text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <circle cx="8.5" cy="11.5" r="1.5" fill="currentColor" />
    <path d="M4 18l4-4 3 3 5-5 4 4" />
  </svg>
);

const AudioIcon = () => (
  <svg viewBox="0 0 24 24" className="size-6 text-pink-500 dark:text-pink-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <path d="M9 18V12h4v2" />
    <circle cx="8" cy="18" r="1.5" fill="currentColor" />
  </svg>
);

const ZipIcon = () => (
  <svg viewBox="0 0 24 24" className="size-6 text-amber-500 dark:text-amber-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <path d="M10 10h4M10 12h4M10 14h4" />
    <rect x="9" y="16" width="6" height="3" rx="0.5" fill="currentColor" />
  </svg>
);

const CodeIcon = () => (
  <svg viewBox="0 0 24 24" className="size-6 text-blue-500 dark:text-blue-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <path d="m8 12-2 2 2 2M12 12l2 2-2 2" />
  </svg>
);

const DocxIcon = () => (
  <svg viewBox="0 0 24 24" className="size-6 text-sky-500 dark:text-sky-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="8" y1="13" x2="16" y2="13" />
    <line x1="8" y1="17" x2="16" y2="17" />
  </svg>
);

const CsvIcon = () => (
  <svg viewBox="0 0 24 24" className="size-6 text-teal-500 dark:text-teal-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <rect x="8" y="12" width="8" height="6" rx="1" />
    <line x1="12" y1="12" x2="12" y2="18" />
    <line x1="8" y1="15" x2="16" y2="15" />
  </svg>
);

const PptxIcon = () => (
  <svg viewBox="0 0 24 24" className="size-6 text-orange-500 dark:text-orange-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <rect x="8" y="12" width="8" height="6" rx="1" fill="currentColor" fillOpacity="0.15" />
    <path d="M10 14h4" />
  </svg>
);

const SvgIcon = () => (
  <svg viewBox="0 0 24 24" className="size-6 text-cyan-500 dark:text-cyan-400" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14 2 14 8 20 8" />
    <circle cx="12" cy="15" r="3" />
  </svg>
);

interface FileTypeItem {
  x: number;
  y: number;
  icon: React.ReactNode;
  name: string;
  color: string;
}

const ConnectionsDiagram: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);

  const fileTypes: FileTypeItem[] = [
    { x: 100, y: 80, icon: <PdfIcon />, name: 'PDF Documents', color: '#ef4444' },
    { x: 250, y: 80, icon: <VideoIcon />, name: 'HD Videos', color: '#6366f1' },
    { x: 400, y: 80, icon: <ImageIcon />, name: 'Images & Photos', color: '#10b981' },
    { x: 550, y: 80, icon: <AudioIcon />, name: 'Audio & Music', color: '#ec4899' },
    { x: 700, y: 80, icon: <ZipIcon />, name: 'ZIP Archives', color: '#f59e0b' },
    { x: 100, y: 220, icon: <CodeIcon />, name: 'Code & Scripts', color: '#3b82f6' },
    { x: 250, y: 220, icon: <DocxIcon />, name: 'Word Documents', color: '#0ea5e9' },
    { x: 400, y: 220, icon: <CsvIcon />, name: 'CSV & Spreadsheets', color: '#14b8a6' },
    { x: 550, y: 220, icon: <PptxIcon />, name: 'Presentations', color: '#f97316' },
    { x: 700, y: 220, icon: <SvgIcon />, name: 'Vectors & SVGs', color: '#06b6d4' },
  ];

  const brandX = 400;
  const brandY = 480;
  const isAnyHovered = hoveredIndex !== null;

  return (
    <FadeIn direction="right" className="w-full lg:col-span-7 flex justify-center">
      <div className="w-full max-w-[650px] aspect-5/4 bg-card border border-border rounded-3xl p-2 md:p-10 shadow-xs dark:shadow-none relative overflow-hidden group select-none transition-all duration-500">
        <svg className="w-full h-full relative" viewBox="0 0 800 600" style={{ overflow: 'visible' }}>
          <defs>
            <linearGradient id="line-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.1" />
              <stop offset="70%" stopColor="#6366f1" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.8" />
            </linearGradient>
          </defs>

          {fileTypes.map((item, index) => {
            const startX = item.x;
            const startY = item.y + 40;
            const endX = brandX;
            const endY = brandY - 64;
            const cp1y = startY + 70;
            const cp2y = endY - 90;
            const pathData = `M ${startX} ${startY} C ${startX} ${cp1y}, ${endX} ${cp2y}, ${endX} ${endY}`;
            const isHovered = hoveredIndex === index;

            return (
              <g key={index}>
                <path d={pathData} fill="none" stroke={isHovered ? item.color : 'url(#line-grad)'} strokeWidth="2" style={{ opacity: isHovered ? 1 : isAnyHovered ? 0.1 : 0.5 }} className="transition-all duration-300" />
                <rect x={-8} y={-3} width={16} height={6} rx={3} fill={item.color} style={{ filter: `drop-shadow(0 0 6px ${item.color})`, opacity: isHovered ? 1 : isAnyHovered ? 0.25 : 0.85 }}>
                  <animateMotion dur={`${3 + (index % 3) * 0.7}s`} repeatCount="indefinite" path={pathData} rotate="auto" begin={`${index * 0.35}s`} />
                </rect>
              </g>
            );
          })}

          {fileTypes.map((item, index) => {
            const isHovered = hoveredIndex === index;
            return (
              <foreignObject key={index} x={item.x - 40} y={item.y - 40} width="80" height="80" style={{ overflow: 'visible' }}>
                <motion.div
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  whileHover={{ scale: 1.1, y: -6 }}
                  animate={{ opacity: isHovered ? 1 : isAnyHovered ? 0.5 : 1, scale: isHovered ? 1.15 : isAnyHovered ? 0.95 : 1 }}
                  style={{ borderColor: isHovered ? item.color : undefined, boxShadow: isHovered ? `0 16px 36px -4px ${item.color}35, 0 6px 20px -6px ${item.color}45` : undefined }}
                  className={cn('w-20 h-20 rounded-xl bg-card border border-border', 'shadow-[0_6px_20px_rgba(0,0,0,0.04)] dark:shadow-none flex items-center justify-center cursor-pointer relative z-10 transition-colors duration-300')}
                >
                  <div className="scale-135 flex items-center justify-center">{item.icon}</div>
                </motion.div>
              </foreignObject>
            );
          })}

          <foreignObject x={brandX - 64} y={brandY - 64} width="128" height="128" style={{ overflow: 'visible' }}>
            <motion.div
              animate={{ scale: isAnyHovered ? [1, 1.05, 1] : 1 }}
              transition={{ scale: { repeat: isAnyHovered ? Infinity : 0, duration: 2, ease: 'easeInOut' }, default: { duration: 0.4 } }}
              className={cn('size-32 scale-75 -mt-4 rounded-xl bg-linear-to-br from-primary via-primary to-primary/80 flex items-center justify-center border border-border cursor-pointer')}
            >
              <img src="/favicon.svg" alt="Deoxy" className="size-16 object-contain invert dark:invert-0" />
            </motion.div>
          </foreignObject>
        </svg>
      </div>
    </FadeIn>
  );
};

const InfoSection: React.FC = () => {
  return (
    <div className="w-full flex flex-col items-center lg:items-start text-center lg:text-left lg:gap-6">
      <h2 className="text-2xl md:text-4xl font-semibold md:leading-14 text-foreground">
        Any file format,
        <span className="text-primary ml-2">zero limitations</span>
      </h2>
      <BrandButton href="#" className="mt-3 text-base px-6">
        Explore Deoxy
      </BrandButton>
      <p className="mt-4 text-muted-foreground max-w-lg leading-relaxed text-sm font-medium md:text-xl">
        &quot;Custom-built to handle everything you throw at it. Seamlessly
        upload, organize, and preview high-definition videos, and images
        archives.&quot;
      </p>
    </div>
  );
};

const UnlimitedIntegrations: React.FC = () => {
  return (
    <div className="space-y-6 md:space-y-16">
      <SectionHeading
        badge="Integrations"
        title="Say goodbye to scattered assets"
        description="Centralize your creative assets, making them accessible, organized, and ready to use whenever inspiration strikes."
        align="center"
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-16">
        <ConnectionsDiagram />
        <FadeIn direction="left" delay={0.15} className="w-full lg:col-span-5">
          <InfoSection />
        </FadeIn>
      </div>
    </div>
  );
};

export default UnlimitedIntegrations;
