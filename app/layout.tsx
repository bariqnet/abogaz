import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import Sidebar from './components/Navbar/SideBar/Sidebar'

const inter = Plus_Jakarta_Sans({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'WellZone',
  description: 'Change your Comfort Zone to WellZone',
  icons: {
    icon: 'fav.png',
    apple: 'fav.png',
  },}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
      {children}</body>
  
    </html>
  )
}
