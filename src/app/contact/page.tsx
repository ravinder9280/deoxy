'use client';

import React, { useState } from 'react';
import Section from '@/components/shared/Section';
import SectionHeading from '@/components/SectionHeading';
import FadeIn from '@/components/FadeIn';
import { Button } from '@/components/ui/button';
import { CheckCircle2, ChevronDown } from 'lucide-react';

const companySizes = [
  '1–10 employees',
  '11–50 employees',
  '51–200 employees',
  '201–500 employees',
  '500+ employees',
];

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    companySize: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClassName =
    'w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-all focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50';

  const labelClassName =
    'block text-sm font-medium text-muted-foreground mb-1.5';

  return (
    <Section className="py-20">
      <div className="space-y-12 max-w-2xl mx-auto">
        <SectionHeading
          badge="Contact"
          title="Get in touch with us"
          description="Have a question or want a tailored walkthrough? Fill out the form below and our team will get back to you shortly."
          align="center"
        />

        <FadeIn direction="up" delay={0.1}>
          <div className="rounded-3xl border border-border bg-card p-6 md:p-10 shadow-sm">
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-12 gap-4">
                <div className="size-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  <CheckCircle2 className="size-6" />
                </div>
                <h3 className="text-xl font-bold text-card-foreground">
                  Message sent
                </h3>
                <p className="text-sm text-muted-foreground max-w-sm">
                  Thanks for reaching out, {formData.firstName || 'there'}. Our
                  team will review your request and reply to{' '}
                  <span className="font-medium text-foreground">
                    {formData.email || 'your email'}
                  </span>{' '}
                  soon.
                </p>
                <Button
                  variant="ctaSecondary"
                  className="mt-2 h-10 text-sm"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      firstName: '',
                      lastName: '',
                      email: '',
                      company: '',
                      companySize: '',
                      message: '',
                    });
                  }}
                >
                  Send another message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className={labelClassName}>
                      First name
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) =>
                        setFormData({ ...formData, firstName: e.target.value })
                      }
                      className={inputClassName}
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className={labelClassName}>
                      Last name
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) =>
                        setFormData({ ...formData, lastName: e.target.value })
                      }
                      className={inputClassName}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className={labelClassName}>
                    Work email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label htmlFor="company" className={labelClassName}>
                    Company
                  </label>
                  <input
                    id="company"
                    type="text"
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label htmlFor="companySize" className={labelClassName}>
                    Company size
                  </label>
                  <div className="relative">
                    <select
                      id="companySize"
                      value={formData.companySize}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          companySize: e.target.value,
                        })
                      }
                      className={`${inputClassName} appearance-none pr-10 cursor-pointer`}
                    >
                      <option value="">Choose a size</option>
                      {companySizes.map((size) => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="size-4 text-muted-foreground pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className={labelClassName}>
                    What do you want Deoxy to do?
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className={`${inputClassName} resize-y min-h-[110px]`}
                  />
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="cta"
                    className="h-11 px-7 w-full text-sm md:text-base"
                  >
                    Send
                  </Button>
                </div>
              </form>
            )}
          </div>
        </FadeIn>
      </div>
    </Section>
  );
};

export default ContactPage;

