'use client';

import React from 'react';
import { motion } from 'motion/react';
import SectionHeading from '@/components/SectionHeading';
import FadeIn from '@/components/FadeIn';
import CountUp from '@/components/CountUp';

interface DonutArcProps {
  fraction: number;
  color: string;
  strokeWidth?: number;
  r?: number;
  delay?: number;
  duration?: number;
  instant?: boolean;
}

const SIZE = 120;
const STROKE = 14;
const R = (SIZE - STROKE) / 2;

const DonutArc: React.FC<DonutArcProps> = ({ fraction, color, strokeWidth = STROKE, r = R, delay = 0, duration = 1.4, instant = false }) => {
  const arcCircumference = 2 * Math.PI * r;
  const arcLength = arcCircumference * 0.75;
  const gapLength = arcCircumference * 0.25;
  const filledLength = arcLength * fraction;
  const emptyArcLength = arcLength - filledLength;
  const rotation = -225;
  const transition = instant ? 'none' : `stroke-dasharray ${duration}s cubic-bezier(0.16,1,0.3,1) ${delay}s`;

  return (
    <circle cx={SIZE / 2} cy={SIZE / 2} r={r} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeDasharray={`${filledLength} ${emptyArcLength + gapLength}`} strokeDashoffset={0} transform={`rotate(${rotation} ${SIZE / 2} ${SIZE / 2})`} style={{ transition }} />
  );
};

const Stat: React.FC<{ value: React.ReactNode; label: string; dotColor: string; delay: number }> = ({ value, label, dotColor, delay }) => (
  <motion.div className="flex flex-col items-center gap-1.5" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}>
    <span className="text-lg font-extrabold text-card-foreground tracking-tight leading-none">{value}</span>
    <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground leading-none">
      <span className="size-1.5 rounded-full shrink-0" style={{ backgroundColor: dotColor }} />
      {label}
    </span>
  </motion.div>
);

const RealTimeVitalsCard: React.FC = () => {
  const [filled, setFilled] = React.useState(false);
  const [instant, setInstant] = React.useState(false);

  React.useEffect(() => {
    const initId = setTimeout(() => setFilled(true), 80);
    const intervalId = setInterval(() => {
      setInstant(true);
      setFilled(false);
      requestAnimationFrame(() => { requestAnimationFrame(() => { setInstant(false); setFilled(true); }); });
    }, 3000);
    return () => { clearTimeout(initId); clearInterval(intervalId); };
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-between p-6 bg-card rounded-3xl shadow-xs select-none min-h-[300px] border border-border cursor-pointer overflow-hidden">
      <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider leading-none">Platform Vitals</span>
      <div className="relative">
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
          <circle cx={SIZE / 2} cy={SIZE / 2} r={R} fill="none" stroke="currentColor" strokeWidth={STROKE} strokeLinecap="round" strokeDasharray={`${2 * Math.PI * R * 0.75} ${2 * Math.PI * R * 0.25}`} strokeDashoffset={0} transform={`rotate(-225 ${SIZE / 2} ${SIZE / 2})`} className="text-muted" />
          <DonutArc fraction={filled ? 0.72 : 0} color="var(--primary)" instant={instant} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-extrabold text-card-foreground tracking-tighter leading-none"><CountUp to={72} duration={1.2} />%</span>
          <span className="text-[9px] text-muted-foreground font-bold uppercase mt-1 tracking-wider">Healthy</span>
        </div>
      </div>
      <div className="flex items-center justify-around w-full mt-2 gap-4">
        <Stat value={<CountUp to={99.9} duration={1.2} />} label="Uptime" dotColor="#22c55e" delay={0.6} />
        <Stat value={<CountUp to={50} duration={1} />} label="Latency" dotColor="var(--primary)" delay={0.8} />
      </div>
    </div>
  );
};

const GlobalStatusCard: React.FC = () => (
  <div className="relative w-full h-full flex flex-col p-6 bg-card rounded-3xl shadow-xs select-none min-h-[300px] border border-border cursor-pointer overflow-hidden">
    <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider leading-none mb-4">Global Edge Status</span>
    <div className="flex-1 flex items-center justify-center">
      <div className="grid grid-cols-3 gap-6 w-full max-w-sm">
        {[{ city: 'San Francisco', time: '09:42 AM', status: 'Active' }, { city: 'London', time: '05:42 PM', status: 'Active' }, { city: 'Singapore', time: '01:42 AM', status: 'Standby' }].map((loc) => (
          <div key={loc.city} className="flex flex-col items-center gap-2 p-3 rounded-xl bg-muted/50">
            <span className="text-xs font-bold text-card-foreground">{loc.city}</span>
            <span className="text-[10px] font-mono text-muted-foreground">{loc.time}</span>
            <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full ${loc.status === 'Active' ? 'bg-primary/10 text-primary' : 'bg-secondary text-secondary-foreground'}`}>{loc.status}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const PerformanceCard: React.FC = () => (
  <div className="relative w-full h-full flex flex-col p-6 bg-card rounded-3xl shadow-xs select-none min-h-[200px] border border-border cursor-pointer overflow-hidden">
    <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider leading-none mb-4">Transfer Speed</span>
    <div className="flex-1 flex items-end gap-1">
      {[65, 80, 45, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
        <motion.div key={i} className="flex-1 bg-primary/20 dark:bg-primary/30 rounded-t-sm relative overflow-hidden" style={{ height: `${h}%` }} initial={{ height: 0 }} animate={{ height: `${h}%` }} transition={{ duration: 0.8, delay: i * 0.08 }}>
          <motion.div className="absolute inset-0 bg-primary rounded-t-sm" initial={{ height: 0 }} animate={{ height: '100%' }} transition={{ duration: 0.6, delay: i * 0.08 + 0.3 }} />
        </motion.div>
      ))}
    </div>
  </div>
);

const SystemEvolutionCard: React.FC = () => (
  <div className="relative w-full h-full flex flex-col p-6 bg-card rounded-3xl shadow-xs select-none min-h-[200px] border border-border cursor-pointer overflow-hidden">
    <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider leading-none mb-4">System Evolution</span>
    <div className="flex-1 flex flex-col justify-center gap-3">
      {[{ label: 'Storage Used', value: 68, color: 'bg-primary' }, { label: 'Bandwidth', value: 42, color: 'bg-chart-2' }, { label: 'API Calls', value: 85, color: 'bg-chart-3' }].map((item) => (
        <div key={item.label} className="flex flex-col gap-1">
          <div className="flex justify-between text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
            <span>{item.label}</span><span>{item.value}%</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <motion.div className={`h-full ${item.color} rounded-full`} initial={{ width: 0 }} animate={{ width: `${item.value}%` }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const GeminiBatteryCard: React.FC = () => {
  const barsCount = 8;
  const activeBars = 6;
  const percentage = 94;
  return (
    <motion.div className="relative w-full h-[142px] flex flex-col items-center justify-between p-4 bg-card rounded-3xl shadow-xs select-none cursor-pointer overflow-hidden border border-border">
      <div className="flex items-center gap-3">
        <div className="relative w-7 h-14 border border-border rounded-md p-0.5 flex flex-col-reverse gap-0.5 justify-between items-center bg-muted/50 shadow-2xs">
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-0.5 bg-border rounded-t-xs" />
          {Array.from({ length: barsCount }).map((_, idx) => (
            <motion.div key={idx} className={`w-full h-1.5 rounded-3xs ${idx < activeBars ? 'bg-linear-to-r from-primary to-chart-2 shadow-[0_0_6px_rgba(124,58,237,0.25)]' : 'bg-muted'}`} animate={{ opacity: [0.15, 1, 1, 0.15], scale: [0.95, 1, 1, 0.95] }} transition={{ repeat: Infinity, duration: 2.5, times: [0, 0.3, 0.8, 1], delay: idx * 0.18, ease: 'easeInOut' }} />
          ))}
        </div>
        <div className="text-left leading-none">
          <span className="text-2xl font-medium text-card-foreground tracking-tight block">{percentage}%</span>
          <span className="text-[8px] text-muted-foreground font-bold uppercase block mt-1 tracking-wider">Integrity Ratio</span>
        </div>
      </div>
      <span className="text-[11px] text-card-foreground uppercase tracking-tight text-center leading-none mt-1">AES-256 Crypto Shield</span>
    </motion.div>
  );
};

const ImageOptimizerCard: React.FC = () => (
  <motion.div className="relative w-full h-[142px] flex flex-col justify-between p-4 bg-card rounded-3xl shadow-xs select-none cursor-pointer overflow-hidden border border-border">
    <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider text-center leading-none mt-1">Go Image Optimizer</span>
    <div className="flex flex-col items-center justify-center my-0.5">
      <motion.div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary text-primary-foreground text-[9.5px] font-medium uppercase tracking-wider shadow-xs border border-primary/10 cursor-pointer" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} animate={{ boxShadow: ['0 0 0 0px rgba(124,58,237,0.2)', '0 0 0 6px rgba(124,58,237,0)', '0 0 0 0px rgba(124,58,237,0)'] }} transition={{ repeat: Infinity, duration: 2, ease: 'easeOut' }}>
        <span className="relative flex size-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-foreground/70 opacity-75" />
          <span className="relative inline-flex rounded-full size-2 bg-primary-foreground" />
        </span>
        <span>Optimize</span>
      </motion.div>
      <span className="text-[9.5px] font-extrabold text-card-foreground mt-2 font-mono leading-none">
        <CountUp to={4.2} duration={1.2} /> MB → <CountUp to={420} duration={1.2} /> KB{' '}
        <motion.span className="text-primary font-medium inline-block" animate={{ scale: [1, 1.12, 1] }} transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut', delay: 0.4 }}>
          (-<CountUp to={90} duration={1.2} />%)
        </motion.span>
      </span>
    </div>
    <span className="text-[9px] text-muted-foreground font-bold uppercase text-center leading-none mb-1">High-Performance Go Engine</span>
  </motion.div>
);

const BentoGrid: React.FC = () => {
  return (
    <section className="select-none">
      <SectionHeading
        badge="Analytics"
        title="Direct Architecture. Radical Speed."
        description="See how we outperform traditional cloud drives. Bypassing heavy middleman servers delivers 10x faster direct uploads alongside a 50ms global Cloudflare Edge CDN."
        align="center"
      />
      <FadeIn direction="up">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mt-14">
          <div className="lg:col-span-1 flex"><RealTimeVitalsCard /></div>
          <div className="lg:col-span-2 flex"><GlobalStatusCard /></div>
          <div className="lg:col-span-1 flex"><PerformanceCard /></div>
          <div className="lg:col-span-1 flex"><SystemEvolutionCard /></div>
          <div className="lg:col-span-1 flex flex-col gap-6 lg:gap-8">
            <GeminiBatteryCard />
            <ImageOptimizerCard />
          </div>
        </div>
      </FadeIn>
    </section>
  );
};

export default BentoGrid;
