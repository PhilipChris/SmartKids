import Image from 'next/image'
import React from 'react'

function BookCoverPage({imageUrl}:any) {
  // Use local cover when no real image is available
  const src = (!imageUrl || imageUrl.includes('placeholder'))
    ? '/bookcover2.jpg'
    : imageUrl;

  return (
    <div className='relative h-full w-full'>
        <Image 
          src={src} 
          alt='cover' 
          width={500} 
          height={500}
          sizes='(max-width: 480px) 100vw, 500px'
          className='h-full w-full object-cover'
        />
    </div>
  )
}

export default BookCoverPage
