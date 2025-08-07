import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useI18n } from '@/contexts/I18nContext';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard,
  Package,
  Users,
  UserCheck,
  ShoppingCart,
  Settings,
  Shield,
  ChevronLeft,
  Store
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onToggle }) => {
  const location = useLocation();
  const { t, isRTL } = useI18n();
  const { user } = useAuth();

  const navigation = [
    {
      name: t('nav.dashboard'),
      href: '/dashboard',
      icon: LayoutDashboard,
      current: location.pathname === '/dashboard' || location.pathname === '/',
    },
    {
      name: t('nav.warehouse'),
      href: '/warehouse',
      icon: Package,
      current: location.pathname === '/warehouse',
    },
    {
      name: t('nav.customers'),
      href: '/customers',
      icon: UserCheck,
      current: location.pathname === '/customers',
    },
    {
      name: t('nav.pos'),
      href: '/pos',
      icon: ShoppingCart,
      current: location.pathname === '/pos',
    },
    {
      name: t('nav.users'),
      href: '/users',
      icon: Users,
      current: location.pathname === '/users',
      permission: ['admin', 'manager'],
    },
    {
      name: t('nav.admin'),
      href: '/admin',
      icon: Shield,
      current: location.pathname === '/admin',
      permission: ['admin'],
    },
    {
      name: t('nav.settings'),
      href: '/settings',
      icon: Settings,
      current: location.pathname === '/settings',
    },
  ];

  const filteredNavigation = navigation.filter(item => {
    if (!item.permission) return true;
    return item.permission.includes(user?.role || '');
  });

  return (
    <div className={cn(
      "fixed inset-y-0 z-50 flex flex-col bg-white border-r border-gray-200 shadow-lg transition-all duration-300",
      isOpen ? "w-64" : "w-16",
      isRTL ? "right-0" : "left-0"
    )}>
      {/* Header */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
        <div className={cn("flex items-center", !isOpen && "justify-center")}>
          <Store className="h-8 w-8 text-blue-600" />
          {isOpen && (
            <span className="ml-2 text-xl font-bold text-gray-900">
              StoreERP
            </span>
          )}
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className={cn("lg:flex hidden", !isOpen && "mx-auto")}
        >
          <ChevronLeft className={cn(
            "h-4 w-4 transition-transform",
            !isOpen && "rotate-180"
          )} />
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-2 overflow-y-auto">
        {filteredNavigation.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                "flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors group",
                item.current
                  ? "bg-blue-50 text-blue-700 border border-blue-200"
                  : "text-gray-700 hover:bg-gray-100 hover:text-gray-900",
                !isOpen && "justify-center px-2"
              )}
            >
              <Icon className={cn(
                "h-5 w-5 flex-shrink-0",
                item.current ? "text-blue-600" : "text-gray-500 group-hover:text-gray-700"
              )} />
              {isOpen && (
                <span className="ml-3 truncate">
                  {item.name}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User info */}
      {isOpen && user && (
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center">
            <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-medium">
                {user.name.charAt(0)}
              </span>
            </div>
            <div className="ml-3 flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {user.name}
              </p>
              <p className="text-xs text-gray-500 capitalize">
                {user.role}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;