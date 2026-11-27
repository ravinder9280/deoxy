'use client';

import React, { useState } from 'react';
import SectionHeading from '@/components/SectionHeading';
import BrandButton from '@/components/BrandButton';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface PricingPlan {
  name: string;
  subtitle: string;
  storage: string;
  monthlyPrice: number;
  yearlyPrice: number;
  btnText: string;
  features: string[];
  isPro?: boolean;
}

const plans: PricingPlan[] = [
  {
    name: 'Free',
    subtitle: 'For personal use',
    storage: '500 MB',
    monthlyPrice: 0,
    yearlyPrice: 0,
    btnText: 'Get Started',
    features: ['500 MB storage', 'Basic file preview', 'Folder organization', 'Share links'],
  },
  {
    name: 'Pro',
    subtitle: 'For professionals',
    storage: '50 GB',
    monthlyPrice: 9,
    yearlyPrice: 86,
    btnText: 'Upgrade to Pro',
    features: ['50 GB storage', 'HD video preview', 'Priority uploads', 'Team sharing', 'API access'],
    isPro: true,
  },
  {
    name: 'Enterprise',
    subtitle: 'For teams & businesses',
    storage: '500 GB',
    monthlyPrice: 29,
    yearlyPrice: 278,
    btnText: 'Contact Sales',
    features: ['500 GB storage', '4K video preview', 'Unlimited bandwidth', 'SSO & RBAC', 'Dedicated support', 'Custom domain'],
  },
];

const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <div className="space-y-10 max-w-6xl mx-auto">
      <SectionHeading
        badge="Pricing"
        title="Simple, transparent plans."
        description="Select the perfect cloud storage tier to back up, share, and access your assets from anywhere with full privacy."
        align="center"
      />

      <div className="flex items-center justify-center gap-4 mt-6 select-none">
        <span onClick={() => setBillingCycle('monthly')} className={cn('text-sm font-semibold transition-colors duration-200 cursor-pointer', billingCycle === 'monthly' ? 'text-foreground' : 'text-muted-foreground hover:text-foreground/80')}>Monthly</span>
        <button onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')} className="w-14 h-7 bg-muted rounded-full p-1 cursor-pointer transition-colors duration-300 flex items-center relative focus:outline-hidden" aria-label="Toggle billing cycle">
          <div className={cn('bg-primary rounded-full w-5 h-5 transition-transform duration-300 shadow-sm', billingCycle === 'yearly' ? 'translate-x-7' : 'translate-x-0')} />
        </button>
        <div className="flex items-center cursor-pointer" onClick={() => setBillingCycle('yearly')}>
          <span className={cn('text-sm font-semibold transition-colors duration-200', billingCycle === 'yearly' ? 'text-foreground' : 'text-muted-foreground hover:text-foreground/80')}>Yearly</span>
          <span className="text-xs font-bold text-primary ml-1.5 bg-primary/10 px-2 py-0.5 rounded-full select-none">20% off</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 items-stretch">
        {plans.map((plan) => {
          const price = billingCycle === 'monthly' ? plan.monthlyPrice : Math.round(plan.yearlyPrice / 12);
          return (
            <div key={plan.name} className={cn('flex flex-col rounded-[2.5rem] overflow-hidden border border-border bg-card transition-all duration-300', 'hover:shadow-[0_20px_50px_rgba(0,0,0,0.04)] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.2)]', plan.isPro && 'ring-2 ring-primary/20')}>
              <div className="p-5 md:p-9 flex flex-col justify-between min-h-[100px] md:min-h-[230px] bg-card border-b border-border">
                <div>
                  <div className="flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <h3 className="text-lg md:text-xl font-bold tracking-tight text-card-foreground">{plan.name}</h3>
                      <p className="text-xs md:text-sm font-medium text-muted-foreground leading-snug">{plan.subtitle}</p>
                    </div>
                    <div className="flex flex-col items-end text-card-foreground shrink-0">
                      <div className="flex items-baseline">
                        <span className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight">${price}</span>
                        <span className="text-xs md:text-sm text-muted-foreground font-medium ml-1">/month</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-8">
                  {plan.isPro ? (
                    <button className={cn('w-full text-sm md:text-base text-primary-foreground bg-linear-to-b from-primary via-primary to-primary/80 hover:bg-primary/90 rounded-4xl px-4 py-3 font-semibold shadow-md shadow-primary/30', 'ring-1 ring-primary/90 hover:ring-primary/70', 'transition-all duration-300 ease-in-out cursor-pointer text-center flex justify-center items-center')}>{plan.btnText}</button>
                  ) : (
                    <BrandButton label={plan.btnText} className="w-full text-center flex justify-center py-3 text-sm md:text-base cursor-pointer" />
                  )}
                </div>
              </div>
              <div className="p-5 md:p-9 flex-1 bg-muted/50 flex flex-col gap-4 text-left">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground select-none">Included features:</span>
                <ul className="list-disc pl-5 space-y-3.5 text-xs md:text-sm font-medium text-muted-foreground">
                  {plan.features.map((feature, i) => (<li key={i} className="leading-relaxed">{feature}</li>))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-center">
        <p className="text-sm text-muted-foreground font-medium">
          Still confused?{' '}
          <Link href="#" className="text-primary hover:text-primary/80 font-semibold underline underline-offset-4 cursor-pointer">Start your free trial now</Link>
        </p>
      </div>
    </div>
  );
};

export default Pricing;
