'use client';

import { ReactNode, useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { 
  LayoutDashboard, Users, CreditCard, BookOpen, Settings, 
  Bell, Search, LogOut, Menu, X, School, Shield,
  BarChart3, FileText, Calendar, MessageSquare, Upload
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { authService } from '@/lib/auth';

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifications, setNotifications] = useState(3);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser || !authService.isAdmin()) {
      router.push('/login?role=admin');
    } else {
      setUser(currentUser);
    }
  }, [router]);

  const navigation = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Students', href: '/admin/students', icon: Users },
    { name: 'Teachers', href: '/admin/teachers', icon: Shield },
    { name: 'Fees', href: '/admin/fees', icon: CreditCard },
    { name: 'Assignments', href: '/admin/assignments', icon: BookOpen },
    { name: 'Reports', href: '/admin/reports', icon: BarChart3 },
    { name: 'Announcements', href: '/admin/announcements', icon: MessageSquare },
    { name: 'Calendar', href: '/admin/calendar', icon: Calendar },
    { name: 'Documents', href: '/admin/documents', icon: FileText },
    { name: 'Settings', href: '/admin/settings', icon: Settings },
  ];

  const handleLogout = () => {
    authService.logout();
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading admin portal...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 rounded-md text-gray-500 hover:text-gray-700 hover:bg-gray-100 lg:hidden"
              >
                {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
              
              <div className="flex items-center ml-4 lg:ml-0">
                <School className="h-8 w-8 text-orange-primary" />
                <div className="ml-3">
                  <h1 className="text-lg font-semibold text-gray-900">Admin Portal</h1>
                  <p className="text-sm text-gray-500">Mother Margaret Junior School</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <button className="p-2 rounded-full hover:bg-gray-100 relative">
                  <Bell size={20} className="text-gray-600" />
                  {notifications > 0 && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {notifications}
                    </span>
                  )}
                </button>
              </div>

              <div className="relative">
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-primary focus:border-transparent w-48 lg:w-64"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              </div>

              <div className="relative group">
                <button className="flex items-center space-x-3 focus:outline-none">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-r from-orange-primary to-maroon flex items-center justify-center text-white font-semibold">
                    {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                  </div>
                  <div className="hidden lg:block text-left">
                    <p className="text-sm font-medium text-gray-900">{user.firstName} {user.lastName}</p>
                    <p className="text-xs text-gray-500 capitalize">{user.role}</p>
                  </div>
                </button>
                
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 hidden group-hover:block">
                  <button 
                    onClick={handleLogout}
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <LogOut size={16} className="mr-3" />
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <AnimatePresence>
          {(sidebarOpen || window.innerWidth >= 1024) && (
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              className="w-64 bg-maroon text-white lg:block fixed lg:relative h-[calc(100vh-4rem)] overflow-y-auto z-10"
            >
              <nav className="mt-8 px-4">
                {navigation.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      className={`flex items-center px-4 py-3 mb-2 rounded-lg transition-colors ${
                        isActive
                          ? 'bg-orange-primary text-white'
                          : 'text-white/80 hover:bg-white/10'
                      }`}
                    >
                      <item.icon size={20} className="mr-3" />
                      {item.name}
                    </a>
                  );
                })}
              </nav>

              {/* System Status */}
              <div className="mt-8 px-4">
                <div className="bg-white/10 rounded-lg p-4">
                  <h3 className="font-semibold mb-2">System Status</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Backend:</span>
                      <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Database:</span>
                      <span className="h-2 w-2 rounded-full bg-green-500"></span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className={`flex-1 p-4 lg:p-8 ${sidebarOpen ? 'lg:ml-64' : ''}`}>
          {children}
        </main>
      </div>
    </div>
  );
}