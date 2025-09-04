'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react';
import { GiHamburgerMenu } from 'react-icons/gi';
import { ImCross } from 'react-icons/im';


const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false)
      }
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])
  return (
    <header className='py-4 border-b-2 border-gray-200  xl:px-20 lg:px-14 md:px-8 px-4'>
   <div className='flex justify-between items-center flex-wrap gap-5'>
      <Link href='/' className='xl:text-3xl md:text-2xl text-xl font-Poppins font-bold text-blue-400'>
     SchoolCompass
     </Link>
     <div className='lg:flex hidden gap-5'>
      <Link className='text-xl font-Poppins font-bold text-blue-400' href="/">
      Find School
      </Link>
       <Link className='text-xl font-Poppins font-bold text-blue-400' href="/addSchool">
       Add School
      </Link>
     </div>
      <div onClick={() => setMenuOpen(true)} className='lg:hidden flex h-10 min-w-10 rounded-full bg-blue-400 justify-center items-center cursor-pointer'>
      <GiHamburgerMenu className='text-2xl text-gray-200' />
     </div>
   </div>
    {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 transition-opacity duration-300"
        />
      )}

      {/* Side Drawer Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-white z-[999] p-5 transform transition-transform duration-300 ease-in-out ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center mb-6">
       <div onClick={() => setMenuOpen(false)} className='lg:hidden flex h-12 min-w-12 rounded-full bg-blue-400 justify-center items-center cursor-pointer'>
          <ImCross className='text-2xl text-gray-200' />
        </div>
        </div>
        <div className="flex flex-col gap-5">
         <Link className='md:text-xl text-lg font-Poppins font-bold text-blue-400' href="/">
      Find School
      </Link>
       <Link className='md:text-xl text-lg font-Poppins font-bold text-blue-400' href="/addSchool">
       Add School
      </Link>
        </div>
      </div>
    </header>
  )
}

export default Header