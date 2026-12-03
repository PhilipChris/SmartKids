import Image from 'next/image'
import React from 'react'

function BookCoverPage({imageUrl}:any) {
  const isLocalFallback = imageUrl?.toLowerCase() === '/bookcover2.jpg';
  const src = (!imageUrl || imageUrl.includes('placeholder') || isLocalFallback)
    ? '/bookcover2.JPG'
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
