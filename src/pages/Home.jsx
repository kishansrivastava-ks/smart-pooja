import FAQContactSection from '@/components/Home/FAQContactSection'
import FeaturedPoojas from '@/components/Home/FeaturedPoojas'
import HomePageHero from '@/components/Home/HomePageHero'
import HowItWorks from '@/components/Home/HowItWorks'
import Testimonials from '@/components/Home/Testimonials'
import UpcomingPoojas from '@/components/Home/UpcomingPoojas'
import WhyChooseUs from '@/components/Home/WhyChooseUs'
import React from 'react'

const Home = () => (
  <>
    <HomePageHero />
    <FeaturedPoojas />
    <HowItWorks />
    <WhyChooseUs />
    <UpcomingPoojas />
    <Testimonials />
    <FAQContactSection />
  </>
)

export default Home
