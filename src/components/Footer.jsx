import Link from 'next/link'
import React from 'react'

const Footer = () => {
  return (
    <footer className='py-4 border-t-2 border-gray-200  xl:px-20 lg:px-14 md:px-8 px-4 flex sm:flex-row flex-col sm:gap-20 gap-10'>
      <Link href='/' className='xl:text-5xl md:text-4xl text-3xl font-Poppins font-bold text-blue-400'>
     SchoolCompass
     </Link>
      <div className='flex flex-col gap-5 sm:mt-10'>
      <Link className='text-2xl font-Poppins font-bold text-blue-400' href="/">
      Find School
      </Link>
       <Link className='text-2xl font-Poppins font-bold text-blue-400' href="/addSchool">
       Add School
      </Link>
     </div>
    </footer>
  )
}

export default Footer