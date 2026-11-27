'use client';

import ShinyText from '@/components/ShinyText';
import { BlurShimmerText } from '@/components/blur-shimmer-text';
import { Button } from '@/components/ui/button';
import { ArrowRight, Download } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'motion/react';

const Herosection = () => {
  return (
    <>
      <div className="max-w-5xl mx-auto text-center py-14 md:py-28">
        <HeroBadge />
        <h1>
          <span className="hidden md:block text-3xl md:text-7xl font-bold tracking-tight text-foreground mb-6 leading-tight">
            <BlurShimmerText
              as={motion.span}
              text="Upload, organize, and share"
              className=""
              blur={8}
              transition={{ duration: 0.8 }}
            />
            <br className="hidden md:block" />
            <BlurShimmerText
              as={motion.span}
              text="files without the chaos."
              className=""
              blur={8}
              delay={1}
              transition={{ duration: 0.8 }}
              interval={3.5}
            />
          </span>
          <span className="block md:hidden text-3xl md:text-7xl font-bold tracking-tight text-foreground mb-6 leading-tight">
            <BlurShimmerText
              as={motion.span}
              text="Upload, organize "
              className=""
              blur={8}
              transition={{ duration: 0.8 }}
            />
            <BlurShimmerText
              as={motion.span}
              text="and share"
              className=""
              blur={8}
              delay={1}
              transition={{ duration: 0.8 }}
            />
            <BlurShimmerText
              as={motion.span}
              text="files without the chaos."
              className=""
              blur={8}
              delay={1.6}
              transition={{ duration: 0.8 }}
              interval={3.5}
            />
          </span>
        </h1>
        <HeroSubheadline />
        <div className="flex justify-center gap-4 mt-8">
          <Link href="#">
            <Button className={'h-12'} variant="cta">
              <Download className="size-6" />
              <span className="font-semibold">Download Now</span>
            </Button>
          </Link>
          <Link href="#">
            <Button className={'h-12'} variant="ctaSecondary">
              <span className="font-semibold">Book A Demo</span>
              <span className="bg-background flex items-center justify-center rounded-full w-8 h-8 ml-2 shadow-md">
                <ArrowRight className="size-4 text-foreground" />
              </span>
            </Button>
          </Link>
        </div>
      </div>

      <div className="py-10 flex md:flex-row flex-col gap-4">
        <div className="w-full flex overflow-hidden rounded-4xl shadow-lg">
          <img
            src="/home/image2.webp"
            alt="Folders and files in Deoxy"
            className="w-full h-full object-contain dark:hidden"
          />
          <img
            src="/home/image1.webp"
            alt="Folders and files in Deoxy"
            className="w-full h-full object-contain hidden dark:block"
          />
        </div>
      </div>
    </>
  );
};

export default Herosection;

const HeroBadge = () => {
  return (
    <div className="flex justify-center mb-6 select-none">
      <div className="bg-card px-1.5 py-1.5 rounded-full shadow border border-border flex items-center gap-2">
        <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-foreground text-background text-xs font-semibold">
          New
        </span>
        <span className="pr-2 text-xs md:text-sm font-semibold">
          <ShinyText
            text="✨  A lightweight cloud drive"
            speed={2}
            delay={0}
            color="var(--foreground)"
            shineColor="var(--background)"
            spread={120}
            direction="left"
            yoyo={false}
            pauseOnHover={false}
            disabled={false}
          />
        </span>
      </div>
    </div>
  );
};

const HeroSubheadline = () => {
  return (
    <div className="overflow-hidden h-fit">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.7, duration: 0.8, ease: 'easeOut' }}
        className="mt-4 text-sm md:text-xl text-muted-foreground font-medium"
      >
        Drop in documents, images, and projects—keep them in folders you
        control. Share when you need to, with{' '}
        <span className="font-semibold text-foreground">
          less clutter and fewer steps
        </span>{' '}
        than a full enterprise suite.
      </motion.p>
    </div>
  );
};
