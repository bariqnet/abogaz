import type { Metadata } from 'next'
import { Cairo } from 'next/font/google'
import './globals.css'
import Sidebar from './components/Navbar/SideBar/Sidebar'
import GraphQLProvider from './lib/provider';
import { Amplify } from 'aws-amplify';
import config from './aws-exports';
import { fetchAuthSession } from 'aws-amplify/auth';
Amplify.configure(config, { ssr: true });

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
        <GraphQLProvider>
          {children}
        </GraphQLProvider>
      </body>
    </html>
  )
}
