'use client'

import { useState } from 'react'
import { Menu } from 'lucide-react'
import Sidebar from '../components/Navbar/SideBar/Sidebar'

export default function PanelLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-gray-200 bg-white/95 px-4 py-3 backdrop-blur-sm lg:hidden">
        <img src="/logo.png" width={80} alt="Logo" />
        <button
          onClick={() => setSidebarOpen(true)}
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 transition-colors"
          aria-label="فتح القائمة"
        >
          <Menu size={22} />
        </button>
      </header>

      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content area - offset by sidebar width on desktop */}
      <div className="lg:mr-64">
        {children}
      </div>
    </div>
  )
}
