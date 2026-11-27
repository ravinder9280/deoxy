'use client';

import Section from '@/components/shared/Section';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const Navbar = () => {
    const navItems = [
        { label: 'Features', href: '/features' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'About Us', href: '/about' },
        { label: 'Contact', href: '/contact' },
    ];

    return (
        <Section className="py-4 w-full">
            <div className="flex justify-between items-center">
                <Link href="/" className="flex gap-2 items-center">
                    <span className="text-2xl text-foreground font-bold mt-1.5">
                        Deoxy
                    </span>
                </Link>
                <div className="hidden md:flex items-center justify-center gap-6">
                    {navItems.map((item) => (
                        <a
                            className="text-base text-muted-foreground hover:text-foreground transition-all duration-300 font-semibold"
                            key={item.href}
                            href={item.href}
                        >
                            {item.label}
                        </a>
                    ))}
                </div>
                <Button className={'h-10'} variant={'cta'}>Start For Free</Button>
            </div>
        </Section>
    );
};

export default Navbar;
