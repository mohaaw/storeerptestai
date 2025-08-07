# StoreERP - Comprehensive Store Management System

A modern, feature-rich ERP system built with React, TypeScript, and Shadcn-ui for complete store management operations.

![StoreERP Dashboard](https://via.placeholder.com/800x400/3b82f6/ffffff?text=StoreERP+Dashboard)

## 🚀 Features

### Core Modules
- **📊 Dashboard** - Real-time analytics, sales trends, and KPIs
- **📦 Warehouse Management** - Inventory tracking, stock alerts, product management
- **👥 User Management** - Role-based access control, user permissions
- **👤 Customer Management** - CRM, customer database, order history
- **💳 Point of Sale (POS)** - Modern POS interface with multiple payment methods
- **⚙️ Admin Panel** - System monitoring, logs, backup management
- **🔧 Settings** - Comprehensive configuration options

### Advanced Features
- **🌐 Multi-language Support** - English and Arabic with RTL support
- **🎨 Theme System** - Light/Dark/System themes with ERP-next inspired design
- **🔐 Authentication & Authorization** - Role-based access (Admin, Manager, Cashier, Employee)
- **📱 Responsive Design** - Mobile-friendly across all modules
- **📈 Data Visualization** - Interactive charts and analytics
- **🔔 Notifications** - Toast notifications and system alerts
- **🔍 Advanced Search & Filtering** - Across all data tables

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **UI Components**: Shadcn-ui + Tailwind CSS
- **Charts**: Recharts for data visualization
- **State Management**: React Context API
- **Routing**: React Router v6
- **Build Tool**: Vite
- **Package Manager**: pnpm
- **Linting**: ESLint with TypeScript rules

## 🎯 Demo Accounts

| Role | Email | Password | Permissions |
|------|-------|----------|-------------|
| Admin | admin@store.com | admin123 | Full system access |
| Manager | manager@store.com | manager123 | Warehouse, customers, users, reports |
| Cashier | cashier@store.com | cashier123 | POS, customers |

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/store-erp.git
   cd store-erp
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Start development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
pnpm build
# or
npm run build
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── auth/           # Authentication components
│   ├── layout/         # Layout components (Header, Sidebar, etc.)
│   └── ui/             # Shadcn-ui components
├── contexts/           # React Context providers
│   ├── AuthContext.tsx # Authentication state
│   └── I18nContext.tsx # Internationalization
├── pages/              # Main application pages
│   ├── Dashboard.tsx   # Dashboard with analytics
│   ├── Warehouse.tsx   # Inventory management
│   ├── Users.tsx       # User management
│   ├── Customers.tsx   # Customer management
│   ├── POS.tsx         # Point of Sale
│   ├── Admin.tsx       # Admin panel
│   ├── Settings.tsx    # System settings
│   └── Login.tsx       # Authentication page
├── lib/                # Utility functions
└── hooks/              # Custom React hooks
```

## 🎨 Key Features Breakdown

### Dashboard
- Real-time sales analytics
- Interactive charts (Line, Bar, Pie)
- KPI cards with trend indicators
- Low stock alerts
- Recent orders overview

### Warehouse Management
- Complete product catalog
- SKU-based inventory tracking
- Category management
- Stock level monitoring
- Import/Export functionality
- Low stock alerts

### Point of Sale (POS)
- Modern, intuitive interface
- Shopping cart functionality
- Multiple payment methods (Cash, Card, Debit)
- Customer selection
- Receipt generation
- Real-time inventory updates

### User Management
- Role-based access control
- User permissions matrix
- Activity tracking
- Profile management
- Secure authentication

### Settings Panel
- **General**: Company info, regional settings
- **Appearance**: Theme customization, color schemes
- **Notifications**: Email, SMS, push notifications
- **Security**: 2FA, session management, password policies
- **POS**: Tax rates, receipt settings
- **Inventory**: Stock thresholds, auto-reorder settings

## 🌐 Internationalization

The system supports multiple languages with proper RTL (Right-to-Left) layout for Arabic:

- **English** (Default)
- **Arabic** (العربية) with RTL support

Language switching is available in the header and settings panel.

## 🔒 Security Features

- JWT-based authentication
- Role-based authorization
- Session management
- Password encryption
- Two-factor authentication support
- Audit logging

## 📱 Responsive Design

The application is fully responsive and works seamlessly across:
- Desktop computers
- Tablets
- Mobile phones
- Various screen sizes and orientations

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Shadcn-ui](https://ui.shadcn.com/) for the excellent UI components
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
- [Recharts](https://recharts.org/) for beautiful data visualizations
- [Lucide React](https://lucide.dev/) for the icon library
- [ERPNext](https://erpnext.com/) for design inspiration

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Contact us at support@storeerp.com

---

**Built with ❤️ using Modern Web Technologies**