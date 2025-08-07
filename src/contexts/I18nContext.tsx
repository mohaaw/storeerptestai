import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Translations {
  [key: string]: {
    [locale: string]: string;
  };
}

interface I18nContextType {
  locale: string;
  setLocale: (locale: string) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations: Translations = {
  // Navigation
  'nav.dashboard': {
    en: 'Dashboard',
    ar: 'لوحة التحكم'
  },
  'nav.warehouse': {
    en: 'Warehouse',
    ar: 'المستودع'
  },
  'nav.users': {
    en: 'Users',
    ar: 'المستخدمين'
  },
  'nav.customers': {
    en: 'Customers',
    ar: 'العملاء'
  },
  'nav.pos': {
    en: 'Point of Sale',
    ar: 'نقطة البيع'
  },
  'nav.admin': {
    en: 'Admin',
    ar: 'الإدارة'
  },
  'nav.settings': {
    en: 'Settings',
    ar: 'الإعدادات'
  },
  
  // Common
  'common.save': {
    en: 'Save',
    ar: 'حفظ'
  },
  'common.cancel': {
    en: 'Cancel',
    ar: 'إلغاء'
  },
  'common.edit': {
    en: 'Edit',
    ar: 'تعديل'
  },
  'common.delete': {
    en: 'Delete',
    ar: 'حذف'
  },
  'common.add': {
    en: 'Add',
    ar: 'إضافة'
  },
  'common.search': {
    en: 'Search',
    ar: 'بحث'
  },
  'common.filter': {
    en: 'Filter',
    ar: 'تصفية'
  },
  'common.export': {
    en: 'Export',
    ar: 'تصدير'
  },
  'common.import': {
    en: 'Import',
    ar: 'استيراد'
  },
  'common.loading': {
    en: 'Loading...',
    ar: 'جاري التحميل...'
  },
  'common.noData': {
    en: 'No data available',
    ar: 'لا توجد بيانات متاحة'
  },
  
  // Auth
  'auth.login': {
    en: 'Login',
    ar: 'تسجيل الدخول'
  },
  'auth.logout': {
    en: 'Logout',
    ar: 'تسجيل الخروج'
  },
  'auth.email': {
    en: 'Email',
    ar: 'البريد الإلكتروني'
  },
  'auth.password': {
    en: 'Password',
    ar: 'كلمة المرور'
  },
  'auth.welcome': {
    en: 'Welcome to Store Management System',
    ar: 'مرحباً بك في نظام إدارة المتجر'
  },
  
  // Dashboard
  'dashboard.title': {
    en: 'Dashboard',
    ar: 'لوحة التحكم'
  },
  'dashboard.totalSales': {
    en: 'Total Sales',
    ar: 'إجمالي المبيعات'
  },
  'dashboard.totalOrders': {
    en: 'Total Orders',
    ar: 'إجمالي الطلبات'
  },
  'dashboard.totalCustomers': {
    en: 'Total Customers',
    ar: 'إجمالي العملاء'
  },
  'dashboard.lowStock': {
    en: 'Low Stock Items',
    ar: 'المنتجات قليلة المخزون'
  },
  
  // Warehouse
  'warehouse.title': {
    en: 'Warehouse Management',
    ar: 'إدارة المستودع'
  },
  'warehouse.products': {
    en: 'Products',
    ar: 'المنتجات'
  },
  'warehouse.inventory': {
    en: 'Inventory',
    ar: 'المخزون'
  },
  'warehouse.categories': {
    en: 'Categories',
    ar: 'الفئات'
  },
  
  // POS
  'pos.title': {
    en: 'Point of Sale',
    ar: 'نقطة البيع'
  },
  'pos.cart': {
    en: 'Cart',
    ar: 'السلة'
  },
  'pos.total': {
    en: 'Total',
    ar: 'المجموع'
  },
  'pos.payment': {
    en: 'Payment',
    ar: 'الدفع'
  },
  
  // Settings
  'settings.title': {
    en: 'Settings',
    ar: 'الإعدادات'
  },
  'settings.general': {
    en: 'General',
    ar: 'عام'
  },
  'settings.language': {
    en: 'Language',
    ar: 'اللغة'
  },
  'settings.theme': {
    en: 'Theme',
    ar: 'المظهر'
  },
  'settings.notifications': {
    en: 'Notifications',
    ar: 'الإشعارات'
  }
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export const I18nProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [locale, setLocale] = useState<string>(() => {
    return localStorage.getItem('erp-locale') || 'en';
  });

  const isRTL = locale === 'ar';

  const t = (key: string): string => {
    return translations[key]?.[locale] || key;
  };

  const handleSetLocale = (newLocale: string) => {
    setLocale(newLocale);
    localStorage.setItem('erp-locale', newLocale);
    document.documentElement.dir = newLocale === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLocale;
  };

  // Set initial direction
  React.useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = locale;
  }, [locale, isRTL]);

  return (
    <I18nContext.Provider value={{
      locale,
      setLocale: handleSetLocale,
      t,
      isRTL
    }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
};