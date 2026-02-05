import React from 'react'

const OverviewNav = () => {
  return (
    <div className='h-20 w-full rounded-t-2xl flex items-center justify-center'>
      <div className='h-20 w-[70%] flex items-center justify-center gap-4'>
        <div className='h-10 w-40 bg-white rounded-full flex items-center justify-center text-sm font-extrabold inset-shadow-sm inset-shadow-gray-500'>OVERVIEW</div>
        <div className='h-10 w-40 bg-white rounded-full flex items-center justify-center text-sm font-extrabold inset-shadow-sm inset-shadow-gray-500'>TOP BUYS</div>
        <div className='h-10 w-40 bg-white rounded-full flex items-center justify-center text-sm font-extrabold inset-shadow-sm inset-shadow-gray-500'>SOLD PLAYERS</div>
        <div className='h-10 w-40 bg-white rounded-full flex items-center justify-center text-sm font-extrabold inset-shadow-sm inset-shadow-gray-500'>UNSOLD PLAYERS</div>
        <div className='h-10 w-40 bg-white rounded-full flex items-center justify-center text-sm font-extrabold inset-shadow-sm inset-shadow-gray-500'>VIDEOS</div>
      </div>
    </div>
  )
}

export default OverviewNav
