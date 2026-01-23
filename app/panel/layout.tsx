import type { Metadata } from 'next'
import { Cairo } from 'next/font/google'
import { Amplify } from 'aws-amplify';
import { fetchAuthSession } from 'aws-amplify/auth';
import { FaBars } from 'react-icons/fa';
import Sidebar from '../components/Navbar/SideBar/Sidebar';
import config from '@/tailwind.config';
 
const cairo = Cairo({ subsets: ['arabic', 'latin'] })

export const metadata: Metadata = {
  title: 'AboGas - Admin',
  // description: 'غيّر منطقة الراحة الخاصة بك إلى نور العراق',
  icons: {
    icon: 'fav.png',
    apple: 'fav.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={cairo.className}>
      <div className="drawer min-h-screen bg-base-200 lg:drawer-open">
		<input id="my-drawer" type="checkbox" className="drawer-toggle" />

    <label
      htmlFor="my-drawer"
      className="btn btn-square btn-ghost fixed right-4 top-4 z-40 bg-white/80 shadow-sm backdrop-blur lg:hidden"
      aria-label="فتح القائمة"
    >
      <FaBars />
    </label>

  <Sidebar></Sidebar>
  {children}
  </div></body>
  
    </html>
  )
}
