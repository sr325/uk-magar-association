import { Outlet, Link, useLocation, useNavigate } from 'react-router'
import {
  LayoutDashboard, Calendar, Users, UserCheck, Newspaper, Bell,
  Image, BookOpen, Shirt, CreditCard, History, Phone, Languages,
  LogOut, ChevronLeft, Menu, X,
} from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { useState } from 'react'
import { cn } from '../../lib/utils'

const sidebarItems = [
  { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
  { label: 'Events', path: '/admin/events', icon: Calendar },
  { label: 'Committee', path: '/admin/committee', icon: Users },
  { label: 'Executive', path: '/admin/executive', icon: UserCheck },
  { label: 'News', path: '/admin/news', icon: Newspaper },
  { label: 'Notifications', path: '/admin/notifications', icon: Bell },
  { label: 'Slideshow', path: '/admin/slideshow', icon: Image },
  { label: 'Language', path: '/admin/language', icon: BookOpen },
  { label: 'Clothing', path: '/admin/clothing', icon: Shirt },
  { label: 'Membership', path: '/admin/membership', icon: CreditCard },
  { label: 'History', path: '/admin/history', icon: History },
  { label: 'Contact', path: '/admin/contact', icon: Phone },
  { label: 'Translations', path: '/admin/translations', icon: Languages },
]

export function AdminLayout() {
  const { signOut } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleSignOut = async () => {
    await signOut()
    navigate('/admin/login')
  }

  const isActive = (path: string) => {
    if (path === '/admin') return location.pathname === '/admin'
    return location.pathname.startsWith(path)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile header */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-white border-b border-gray-200">
        <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-lg hover:bg-gray-100">
          <Menu className="w-6 h-6" />
        </button>
        <span className="font-semibold text-gray-900">Admin Panel</span>
        <Link to="/" className="text-sm text-primary font-medium">View Site</Link>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <div className="fixed left-0 top-0 bottom-0 w-64 bg-white overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <span className="font-semibold text-gray-900">Admin Panel</span>
              <button onClick={() => setSidebarOpen(false)} className="p-1 rounded-lg hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <SidebarContent
              isActive={isActive}
              onSignOut={handleSignOut}
              onItemClick={() => setSidebarOpen(false)}
            />
          </div>
        </div>
      )}

      <div className="flex">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-64 min-h-screen bg-white border-r border-gray-200 fixed left-0 top-0 bottom-0 overflow-y-auto">
          <div className="p-4 border-b border-gray-200">
            <Link to="/" className="flex items-center gap-2 text-gray-600 hover:text-primary text-sm">
              <ChevronLeft className="w-4 h-4" />
              Back to Site
            </Link>
            <h1 className="font-bold text-lg text-gray-900 mt-2">Admin Panel</h1>
          </div>
          <SidebarContent isActive={isActive} onSignOut={handleSignOut} />
        </aside>

        {/* Main content */}
        <div className="flex-1 lg:ml-64 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

function SidebarContent({
  isActive,
  onSignOut,
  onItemClick,
}: {
  isActive: (path: string) => boolean
  onSignOut: () => void
  onItemClick?: () => void
}) {
  return (
    <nav className="p-3 space-y-1">
      {sidebarItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          onClick={onItemClick}
          className={cn(
            'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
            isActive(item.path)
              ? 'bg-primary text-white'
              : 'text-gray-700 hover:bg-gray-100'
          )}
        >
          <item.icon className="w-5 h-5" />
          {item.label}
        </Link>
      ))}
      <hr className="my-3 border-gray-200" />
      <button
        onClick={onSignOut}
        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 w-full transition-colors"
      >
        <LogOut className="w-5 h-5" />
        Sign Out
      </button>
    </nav>
  )
}
