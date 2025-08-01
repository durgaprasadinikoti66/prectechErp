import type React from "react"
import { Bell, Search, User } from "lucide-react"
import { Input } from "../ui/Input"

interface HeaderProps {
  title: string
}

export const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header className="bg-white border-b border-secondary-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-secondary-900">{title}</h1>
          <p className="text-sm text-secondary-500 mt-1">Welcome back! Here's what's happening today.</p>
        </div>

        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="w-80">
            <Input placeholder="Search..." leftIcon={<Search className="h-4 w-4" />} />
          </div>

          {/* Notifications */}
          <button className="relative p-2 text-secondary-400 hover:text-secondary-600 transition-colors">
            <Bell className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 h-4 w-4 bg-error-500 text-white text-xs rounded-full flex items-center justify-center">
              3
            </span>
          </button>

          {/* Profile */}
          <button className="flex items-center gap-2 p-2 rounded-lg hover:bg-secondary-100 transition-colors">
            <div className="h-8 w-8 bg-primary-100 rounded-full flex items-center justify-center">
              <User className="h-4 w-4 text-primary-600" />
            </div>
            <span className="text-sm font-medium text-secondary-700">John Doe</span>
          </button>
        </div>
      </div>
    </header>
  )
}
