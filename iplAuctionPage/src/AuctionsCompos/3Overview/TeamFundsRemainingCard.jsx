import React from 'react'
import CardImg from './CardImg'
import Cardinfo from './Cardinfo'

const TeamFundsRemainingCard = () => {
  return (
    <div className='flex items-center justify-center -mt-55 z-10 relative'>
      <div className='min-h-screen w-[80%] bg-gray-400'>
      <CardImg />
      <Cardinfo />
      </div>
    </div>
  )
}

export default TeamFundsRemainingCard
