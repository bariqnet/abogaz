import Link from 'next/link';
import React from 'react'
import { FaGlobe, FaInstagram, FaLayerGroup, FaLinkedin, FaPlay, FaUsers } from "react-icons/fa";

const Page = () => {
  return (
    <div className='flex min-h-screen flex-col items-center justify-center space-y-2 bg-purple-600 px-4 sm:px-10' style={{backgroundImage:'url(bb.png)',backgroundSize:'contain',backgroundRepeat:'no-repeat',backgroundPosition:'bottom' }}>
  <img height={50} width={200}  src='logo_footer.svg' />

<div className='w-full  text-center font-bold text-4xl text-white py-10 '>
Bizi takip etmeyi unutmayın!</div>

  
 <Link href={'https://forms.gle/NhsAZFiWBgoJr7pY8 '} className='flex text-white px-2  w-full max-w-4xl  justify-center  text-xl space-x-2 items-center   py-4 bg-opacity-40 bg-black rounded-2xl ' style={{border:'1px solid #fff'}}>
    <div className='text-4xl'><FaUsers  /> </div><p className='text-sm'>Ücretsiz ebeveyn grupları detaylı bilgi ve kayıt</p>
  </Link> <Link href={'https://www.instagram.com/NoorAliraqapp/'} className='flex text-white w-full max-w-xl   justify-center  text-center   text-xl space-x-2 items-center   py-4 bg-opacity-40 bg-black rounded-2xl ' style={{border:'1px solid #fff'}}>
  <div className='text-4xl'><FaInstagram  /> </div> <p>Instagram</p>
  </Link> <Link href={'https://www.linkedin.com/company/NoorAliraqapp/'} className='flex text-white w-full max-w-xl   justify-center  text-center   text-xl space-x-2 items-center   py-4 bg-opacity-40 bg-black rounded-2xl ' style={{border:'1px solid #fff'}}>
  <div className='text-4xl'><FaLinkedin  /> </div><p>Linkedin</p>
  </Link> <Link href={' https://www.NoorAliraq.app/'} className='flex text-white  w-full  max-w-xl  justify-center text-center   text-xl space-x-2 items-center   py-4 bg-opacity-40 bg-black rounded-2xl ' style={{border:'1px solid #fff'}}>
  <div className='text-4xl'><FaGlobe  /> </div><p>Websitesi</p>
  </Link> 

    </div>
  )
}

export default Page
