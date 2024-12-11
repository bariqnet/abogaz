import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import Sidebar from './components/Navbar/SideBar/Sidebar'
import GraphQLProvider from './lib/provider';
import { Amplify } from 'aws-amplify';
import config from './aws-exports';
import { fetchAuthSession } from 'aws-amplify/auth';
Amplify.configure(config,{ ssr: true });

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
      <GraphQLProvider>

      {children}
      </GraphQLProvider></body>
  
    </html>
  )
}
