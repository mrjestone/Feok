import React from 'react'
import FirstComingSoon from './FirstComingSoon'
import SecondComingSoon from './SecondComingSoon'
import ThirdComingSoon from './ThirdComingSoon'

export default function CommingSoonSection() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <FirstComingSoon />
      <SecondComingSoon />
      <ThirdComingSoon />
    </div>
  )
}
