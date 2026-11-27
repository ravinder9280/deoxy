'use client';

import React from 'react';
import Section from '@/components/shared/page';

interface FooterLink {
  label: string;
  href: string;
}

const quickLinks: FooterLink[] = [
  { label: 'Features', href: '#feature' },
  { label: 'Integration', href: '#integration' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Github', href: 'https://github.com' },
];

const FooterLinkColumn = ({ title, links }: { title: string; links: FooterLink[] }) => (
  <div className="flex flex-col gap-4">
    <p className="text-sm font-semibold text-foreground">{title}</p>
    <ul className="flex flex-col gap-2.5">
      {links.map((link) => {
        const isExternal = link.href.startsWith('http');
        const baseClass = 'text-sm text-muted-foreground hover:text-foreground transition-colors duration-200';
        return (
          <li key={link.href}>
            {isExternal ? (
              <a href={link.href} target="_blank" rel="noopener noreferrer" className={baseClass}>{link.label}</a>
            ) : (
              <a href={link.href} className={baseClass}>{link.label}</a>
            )}
          </li>
        );
      })}
    </ul>
  </div>
);

const Footer = () => {
  const [year, setYear] = React.useState(2026);

  React.useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-background">
      <Section className="px-4 sm:px-9 pt-12 pb-4 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-2.5">
            <span className="text-xl font-bold tracking-tight text-foreground">Deoxy</span>
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium uppercase text-muted-foreground">Follow us on</p>
            <div className="flex items-center gap-2">
              {['GitHub', 'Twitter'].map((s) => (
                <a key={s} href="#" target="_blank" rel="noopener noreferrer" aria-label={s} className="flex items-center justify-center size-8 rounded-md border border-border text-muted-foreground hover:text-foreground hover:border-border transition-colors duration-200 text-xs font-bold">
                  {s[0]}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-12 mt-12 md:mt-0">
          <FooterLinkColumn title="Features" links={quickLinks.slice(0, 3)} />
          <FooterLinkColumn title="Links" links={quickLinks.slice(3, 6)} />
        </div>
        <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between border-t border-border pt-6 pb-2 col-span-1 md:col-span-2 gap-4">
          <p className="text-sm text-muted-foreground">&copy; {year} Deoxy. All rights reserved.</p>
        </div>
      </Section>
    </footer>
  );
};

export default Footer;
