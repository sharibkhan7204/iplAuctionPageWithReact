import React from 'react'

const ExVideo = () => {
  return (
    <div className='h-full w-[50%] flex items-start justify-center'>
      <div className='h-[60%] w-[90%] bg-amber-950 mt-5 items-center flex justify-center text-5xl'>
        <video  
        controls
        poster='https://cf-images.eu-west-1.prod.boltdns.net/v1/static/3588749423001/e6614a38-2259-4f4a-acc5-81628e15b272/5b6a0126-29c9-4fd8-a8f7-1f4bfb59a221/1280x720/match/image.jpg'
        className='h-full w-full object-cover'>
          <source src="https://res.cloudinary.com/dygejt2mm/video/upload/v1770322458/IPL_2026_Auction_Live_Updates_Overview_IPLT20_nwxfrj.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  )
}

export default ExVideo
