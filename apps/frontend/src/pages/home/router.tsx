import * as React from 'react'
import Benefits from './components/benefits'
import Cta from './components/cta'
import { benefitOne, benefitTwo } from './components/data'
import Faq from './components/faq'
import Footer from './components/footer'
import Hero from './components/hero'
import Navbar from './components/navbar'
import SectionTitle from './components/section-title'
import Testimonials from './components/testimonials'

export const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <SectionTitle pretitle='Nextly Benefits' title=' Why should you use this landing page' align='center'>
        Nextly is a free landing page & marketing website template for startups and indie projects. Its built with
        Next.js & TailwindCSS. And its completely open-source.
      </SectionTitle>
      <Benefits data={benefitOne} />
      <Benefits imgPos='right' data={benefitTwo} />
      <SectionTitle pretitle='Watch a video' title='Learn how to fullfil your needs' align='center'>
        This section is to highlight a promo or demo video of your product. Analysts says a landing page with video has
        3% more conversion rate. So, don't forget to add one. Just like this.
      </SectionTitle>
      <SectionTitle pretitle='Testimonials' title="Here's what our customers said" align='center'>
        Testimonails is a great way to increase the brand trust and awareness. Use this section to highlight your
        popular customers.
      </SectionTitle>
      <Testimonials />
      <SectionTitle pretitle='FAQ' title='Frequently Asked Questions' align='center'>
        Answer your customers possible questions here, it will increase the conversion rate as well as support or chat
        requests.
      </SectionTitle>
      <Faq />
      <Cta />
      <Footer />
    </>
  )
}
