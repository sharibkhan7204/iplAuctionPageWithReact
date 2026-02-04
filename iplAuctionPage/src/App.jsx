import React from 'react'
import Header from './AuctionsCompos/1Header/Header'
import ExpensivePlayer from './AuctionsCompos/2ExpensivePlayerVideoAndDetails/ExpensivePlayer'
import TeamFundRemaining from './AuctionsCompos/3Overview/TeamFundsRemainingCard'
import Photos from './AuctionsCompos/4AuctionGalary/Photos'



const App = () => {
  return (
    <div className='AuctionParent'>
      <Header />
      <ExpensivePlayer />
      <TeamFundRemaining />
      <Photos />
    </div>
  )
}

export default App
