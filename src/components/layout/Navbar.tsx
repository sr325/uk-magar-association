import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import { Menu, X, ChevronDown, Home, Info, Calendar, BookOpen, Mail, Users } from 'lucide-react'
import { useTranslation } from '../../i18n/LanguageContext'
import { cn } from '../../lib/utils'

interface NavItem {
  labelKey: string
  path?: string
  icon: React.ReactNode
  children?: { labelKey: string; path: string }[]
}

const navItems: NavItem[] = [
  { labelKey: 'nav.home', path: '/', icon: <Home className="w-4 h-4" /> },
  { labelKey: 'nav.about', path: '/about', icon: <Info className="w-4 h-4" /> },
  { labelKey: 'nav.events', path: '/events', icon: <Calendar className="w-4 h-4" /> },
  {
    labelKey: 'nav.learn',
    icon: <BookOpen className="w-4 h-4" />,
    children: [
      { labelKey: 'nav.learn.language', path: '/learn/language' },
      { labelKey: 'nav.learn.clothes', path: '/learn/clothes' },
    ],
  },
  { labelKey: 'nav.contact', path: '/about', icon: <Mail className="w-4 h-4" /> },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null)
  const { t } = useTranslation()
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path
  const isChildActive = (children: { path: string }[]) =>
    children.some((c) => location.pathname === c.path)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border-2 border-gray-800 flex items-center justify-center bg-white">
              <span className="text-gray-800 font-bold text-[6px] leading-tight text-center">
                UK MAGAR
              </span>
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-gray-900 text-lg block leading-tight">UK Magar Association</span>
              <span className="text-gray-500 text-xs block">Wembley Middlesex Branch</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) =>
              item.children ? (
                <div
                  key={item.labelKey}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.labelKey)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    className={cn(
                      'flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors',
                      isChildActive(item.children)
                        ? 'bg-gray-800 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    )}
                  >
                    {item.icon}
                    {t(item.labelKey)}
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                  {openDropdown === item.labelKey && (
                    <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                      {item.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          className={cn(
                            'block px-4 py-2 text-sm transition-colors',
                            isActive(child.path)
                              ? 'bg-gray-800 text-white'
                              : 'text-gray-700 hover:bg-gray-100'
                          )}
                        >
                          {t(child.labelKey)}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.labelKey}
                  to={item.path!}
                  className={cn(
                    'flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors',
                    isActive(item.path!)
                      ? 'bg-gray-800 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  )}
                >
                  {item.icon}
                  {t(item.labelKey)}
                </Link>
              )
            )}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* Admin Link */}
            <Link
              to="/admin"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">{t('nav.admin')}</span>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-16 z-50 bg-white overflow-y-auto">
          <nav className="p-4 space-y-1">
            {navItems.map((item) =>
              item.children ? (
                <div key={item.labelKey}>
                  <button
                    onClick={() =>
                      setMobileAccordion(mobileAccordion === item.labelKey ? null : item.labelKey)
                    }
                    className={cn(
                      'flex items-center justify-between w-full px-4 py-3 rounded-full text-base font-medium transition-colors',
                      isChildActive(item.children)
                        ? 'bg-gray-800 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    )}
                  >
                    <span className="flex items-center gap-2">
                      {item.icon}
                      {t(item.labelKey)}
                    </span>
                    <ChevronDown
                      className={cn(
                        'w-5 h-5 transition-transform',
                        mobileAccordion === item.labelKey && 'rotate-180'
                      )}
                    />
                  </button>
                  {mobileAccordion === item.labelKey && (
                    <div className="ml-4 mt-1 space-y-1">
                      {item.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            'block px-4 py-2.5 rounded-full text-sm transition-colors',
                            isActive(child.path)
                              ? 'bg-gray-800 text-white'
                              : 'text-gray-600 hover:bg-gray-100'
                          )}
                        >
                          {t(child.labelKey)}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.labelKey}
                  to={item.path!}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-3 rounded-full text-base font-medium transition-colors',
                    isActive(item.path!)
                      ? 'bg-gray-800 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  )}
                >
                  {item.icon}
                  {t(item.labelKey)}
                </Link>
              )
            )}
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 px-4 py-3 rounded-full text-base font-medium text-gray-700 hover:bg-gray-100"
            >
              <Users className="w-4 h-4" />
              {t('nav.admin')}
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
