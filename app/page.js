import React from 'react'
import Navbar from '@/components/website/Navbar'
import HeroSection from '@/components/website/HeroSection'
import Footer from '@/components/website/Footer'
import WhatWeOfferSection from '@/components/website/WhatWeOfferSection'
import NextDeliverySection from '@/components/website/NextDeliverySection'
import HottestMealsSection from '@/components/website/HottestMealsSection'
import OurHottestMeals from '@/components/website/OurHottestMeals'
import ComingSoonTitle from '@/components/website/ComingSoonTitle'
import ComminSoonSection from '@/components/website/ComminSoonSection'

import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server'

export default async function Home() {
const {getUser} = getKindeServerSession()
const user = await getUser()

  return (
    <div>
      <Navbar user={user} />
      <HeroSection user={user} />
      <WhatWeOfferSection />
      {/* <NextDeliverySection /> */}
      <OurHottestMeals />
      <HottestMealsSection />
      <ComingSoonTitle />
      <ComminSoonSection />
      <Footer />
    </div>
  )
}
