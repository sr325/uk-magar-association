import { NavLink, Outlet } from 'react-router'
import { useTranslation } from '../../i18n/LanguageContext'
import { cn } from '../../lib/utils'

const tabs = [
  { labelKey: 'about.about_us', path: '/about', end: true },
  { labelKey: 'nav.about.leadership', path: '/about/leadership', end: false },
  { labelKey: 'nav.about.membership', path: '/about/membership', end: false },
]

export default function AboutLayout() {
  const { t } = useTranslation()

  return (
    <div>
      {/* Sub-tab navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 py-3">
            <span className="text-sm font-medium text-gray-500 mr-2">About:</span>
            {tabs.map((tab) => (
              <NavLink
                key={tab.path}
                to={tab.path}
                end={tab.end}
                className={({ isActive }) =>
                  cn(
                    'px-4 py-1.5 rounded-full text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-gray-800 text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  )
                }
              >
                {t(tab.labelKey)}
              </NavLink>
            ))}
          </div>
        </div>
      </div>

      <Outlet />
    </div>
  )
}
