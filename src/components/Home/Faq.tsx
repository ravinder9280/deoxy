'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SectionHeading from '@/components/SectionHeading';
import BrandButton from '@/components/BrandButton';
import { Plus, Minus, MessageSquare, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FaqItem {
  question: string;
  answer: string;
}

const FaqItemComponent: React.FC<{
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}> = ({ question, answer, isOpen, onClick }) => {
  return (
    <motion.div
      layout
      className={cn(
        'group border border-border bg-card rounded-2xl overflow-hidden transition-all duration-300',
        isOpen
          ? 'border-primary/50 shadow-[0_12px_30px_rgba(124,58,237,0.06)]'
          : 'hover:border-ring/50 hover:shadow-[0_8px_20px_rgba(0,0,0,0.02)]',
      )}
    >
      <button onClick={onClick} className="w-full flex items-center justify-between text-left p-2 md:p-4 gap-4 cursor-pointer focus:outline-hidden">
        <span className="text-xs md:text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors duration-200">{question}</span>
        <div className={cn('size-8 rounded-full bg-muted flex items-center justify-center shrink-0 transition-all duration-300', isOpen ? 'bg-primary/10 text-primary rotate-180' : 'text-muted-foreground')}>
          {isOpen ? <Minus className="size-4 shrink-0" /> : <Plus className="size-4 shrink-0" />}
        </div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}>
            <div className="px-6 pb-6 md:px-7 md:pb-7">
              <p className="text-xs md:text-base font-medium text-muted-foreground leading-relaxed">{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const AvatarStack = () => (
  <div className="flex -space-x-2">
    {['bg-primary', 'bg-chart-2', 'bg-chart-3'].map((bg, i) => (
      <div key={i} className={`size-8 rounded-full ${bg} border-2 border-card flex items-center justify-center text-primary-foreground text-xs font-bold`}>
        {String.fromCharCode(65 + i)}
      </div>
    ))}
  </div>
);

const Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqData: FaqItem[] = [
    { question: 'How fast are the file transfers?', answer: 'Incredibly fast. We utilize multipart direct uploads and secure edge caching, meaning uploads and downloads happen directly between your browser and Cloudflare\'s global R2 network. This bypasses typical server bottlenecks, offering speeds up to 10x faster than traditional clouds.' },
    { question: 'What file formats can I store and preview?', answer: 'Built to handle virtually any format. Includes rich, native in-browser previews for HD videos, audio tracks, PDFs, images (including vector SVGs), ZIP archives, and even code syntax-highlighting for developers.' },
    { question: 'Is my data secure in the cloud?', answer: 'Security is our top priority. Files are fully encrypted in transit and stored in highly durable, private Cloudflare R2 buckets. Access control ensures only authorized users with secure links or account credentials can access your assets.' },
    { question: 'How do nested folders work?', answer: 'Features a dynamic drag-and-drop file explorer. You can easily create multi-level nested folders, move files, star important items, and rename directory structures. Everything updates in real-time without needing page refreshes.' },
    { question: 'Can I share assets with external clients?', answer: 'Yes! You can instantly generate secure share links for both individual assets or entire folder structures. You can customize link sharing permissions so clients or external teams can easily download or view files.' },
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div>
      <div className="space-y-10 max-w-4xl mx-auto">
        <SectionHeading badge="FAQ" title="Got questions? We've got answers." description="Discover how to simplify cloud backups, directory organization, and secure sharing in one sleek, unified interface." align="center" />
        <div className="flex flex-col gap-4 w-full">
          {faqData.map((faq, index) => (<FaqItemComponent key={index} question={faq.question} answer={faq.answer} isOpen={openIndex === index} onClick={() => handleToggle(index)} />))}
        </div>
        <div>
          <div className="w-full bg-linear-to-b from-muted/50 to-card border border-border rounded-3xl p-6 md:p-8 flex flex-col gap-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)] dark:shadow-none relative overflow-hidden group">
            <div className="absolute -right-16 -top-16 size-40 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/15 transition-colors duration-500 pointer-events-none" />
            <div className="flex items-center justify-between">
              <AvatarStack />
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20 shadow-xs select-none">
                <span className="relative flex h-1.5 w-1.5"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span><span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary"></span></span>
                Support Online
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-bold text-card-foreground">Still have questions?</h3>
              <p className="text-sm font-medium text-muted-foreground leading-relaxed">Can&apos;t find what you&apos;re looking for? Chat with our team and get an answer in minutes.</p>
            </div>
            <BrandButton href="#" className="w-fit flex items-center justify-center gap-2 group/btn cursor-pointer py-3">
              <MessageSquare className="size-4 shrink-0 transition-transform group-hover/btn:scale-110" />
              <span>Chat with Support</span>
              <ArrowRight className="size-4 shrink-0 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all duration-300" />
            </BrandButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faq;
