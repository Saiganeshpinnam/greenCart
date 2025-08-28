import React from 'react'
import MainBanner from './MainBanner'
import Categories from './Categories'
import BestSeller from './BestSeller'
import BottomBanner from './BottomBanner'
import EmailSubscription from './EmailSubscription'

function Home() {
  return ( 
    <div className='mt-5'>
      <MainBanner />
      <Categories />
      <BestSeller />
      <BottomBanner />
      <EmailSubscription />
      
    </div>
  )
}

export default Home
