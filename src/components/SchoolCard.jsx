'use client'

import Image from 'next/image'
import React from 'react'
import defaultImage from '../../public/default-school.webp'

const SchoolCard = ({ image, name, city, address }) => {
  const imgSrc = image || defaultImage;

  return (
    <div className="flex flex-col gap-3 border rounded-md shadow-md group overflow-hidden md:h-[510px] sm:h-auto">
  <div className="relative w-full h-80">
    <Image
      src={imgSrc}
      alt={name || 'School'}
      fill
      priority
      sizes="(max-width: 768px) 100vw, 
         (max-width: 1200px) 50vw, 
         33vw"
      className="rounded-md object-cover transform transition-transform duration-300 group-hover:scale-105"
    />
  </div>

  <div className='p-4 flex flex-col gap-2 justify-between h-54'>
    <h2 className="text-2xl font-Poppins font-semibold">
      {name}
    </h2>
    <span className="font-Poppins font-extralight text-lg text-gray-600">
      {address}
    </span>
    <span className="font-Poppins font-extralight text-sm text-gray-600">
      {city}
    </span>
    <button className="bg-blue-500 text-white font-bold text-lg py-2 px-4 rounded-md hover:bg-blue-600 transition cursor-pointer">
      Apply Now
    </button>
  </div>
</div>

  )
}

export default SchoolCard
