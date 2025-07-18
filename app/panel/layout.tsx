import type { Metadata } from 'next'
 import '../globals.css'
import Sidebar from '../components/Navbar/SideBar/Sidebar'

 
export const metadata: Metadata = {
  title: 'VSH - Admin',
  // description: 'Change your Comfort Zone to NoorAliraq',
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
      <body >
      <div className="drawer min-h-screen bg-base-200 lg:drawer-open">
		<input id="my-drawer" type="checkbox" className="drawer-toggle" />


  <Sidebar></Sidebar>
  {children}
  </div></body>
  
    </html>
  )
}
