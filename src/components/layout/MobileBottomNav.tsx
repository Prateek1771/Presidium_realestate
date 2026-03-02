import { Home, Search, Heart, User } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const tabs = [
  { label: 'Home', icon: Home, path: '/' },
  { label: 'Search', icon: Search, path: '/properties' },
  { label: 'Favorites', icon: Heart, path: '#' },
  { label: 'Profile', icon: User, path: '#' },
]

export default function MobileBottomNav() {
  const location = useLocation()

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-bg-secondary/95 backdrop-blur-md border-t border-border-subtle">
      <div className="flex items-center justify-around h-16">
        {tabs.map(tab => {
          const isActive = location.pathname === tab.path
          return (
            <Link
              key={tab.label}
              to={tab.path}
              className={`flex flex-col items-center gap-1 py-1 px-3 transition-colors ${
                isActive ? 'text-accent' : 'text-text-muted'
              }`}
            >
              <tab.icon size={20} />
              <span className="text-[10px] font-medium">{tab.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
