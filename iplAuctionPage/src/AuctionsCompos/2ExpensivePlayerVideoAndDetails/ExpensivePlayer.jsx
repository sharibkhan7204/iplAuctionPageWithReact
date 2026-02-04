import React from 'react'
import ExDetails from './ExDetails'
import ExVideo from './ExVideo'

const ExpensivePlayer = () => {
  return (
    <div className='w-full h-[80vh] bg-[#18184A] flex items-center justify-center'>
      <ExVideo />
      <ExDetails />
    </div>
  )
}

export default ExpensivePlayer
