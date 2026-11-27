"use client"

import Section from '@/components/shared/page'
import Navbar from '@/components/Home/Navbar'
import Herosection from '@/components/Home/Hero'
import UnlimitedIntegrations from '@/components/Home/UnlimitedIntegrations'
import Feature from '@/components/Home/Feature'
import Workflow from '@/components/Home/Workflow'
import BentoGrid from '@/components/Home/BentoGrid'
import Pricing from '@/components/Home/Pricing'
import Faq from '@/components/Home/Faq'
import CTA from '@/components/Home/CTA'
import Footer from '@/components/Home/Footer'
import SmoothScroll from '@/components/SmoothScroll'

const Home = () => {
  return (
    <>
      <div className="bg-linear-to-b from-white via-violet-300/70 to-white dark:from-black dark:via-indigo-800/80 dark:to-indigo-800 pb-5">
        <Section>
          <Herosection />
        </Section>
      </div>
      <Section id="integration" className="pt-20 md:pt-32">
        <UnlimitedIntegrations />
      </Section>

      <Section id="workflow" className="pt-20 md:pt-32">
        <Workflow />
      </Section>
      <Section id="usecase" className="pt-20 md:pt-32">
        <BentoGrid />
      </Section>
      
      <Section id="faq" className="pt-20 md:pt-32 ">
        <Faq />
      </Section>
      <Section id="cta" className="pt-20">
        <CTA />
      </Section>
    </> 
  )
}

export default Home
