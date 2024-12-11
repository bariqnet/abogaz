import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import '../globals.css'
import Sidebar from '../components/Navbar/SideBar/Sidebar'

const inter = Plus_Jakarta_Sans({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Sama Almaram - Admin',
  description: 'Change your Comfort Zone to NoorAliraq',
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
      <div className="drawer min-h-screen bg-base-200 lg:drawer-open">
		<input id="my-drawer" type="checkbox" className="drawer-toggle" />


  <Sidebar></Sidebar>
  {children}
  </div></body>
  
    </html>
  )
}
