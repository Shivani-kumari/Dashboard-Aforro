import {
    LayoutDashboard,
    Trophy,
    ShoppingCart,
    Package,
    BarChart2,
    MessageSquare,
    Settings,
    LogOut,
    Zap,
  } from "lucide-react";

const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", active: true },
    { icon: Trophy, label: "Leaderboard" },
    { icon: ShoppingCart, label: "Order" },
    { icon: Package, label: "Products" },
    { icon: BarChart2, label: "Sales Report" },
    { icon: MessageSquare, label: "Messages" },
    { icon: Settings, label: "Settings" },
    { icon: LogOut, label: "Sign Out" },
  ];
export default function Sidebar() {
    return (
      <aside className="w-56 min-h-screen bg-white flex flex-col border-r border-gray-100 shadow-sm">
        {/* Logo */}
        <div className="flex items-center gap-2 px-5 py-5 border-b border-gray-100">
          <div className="w-7 h-7 rounded-lg bg-blue-500 flex items-center justify-center">
            <Zap size={14} className="text-white" />
          </div>
          <span className="font-bold text-gray-800 text-base tracking-tight">
            Dabang
          </span>
        </div>
  
        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {navItems.map(({ icon: Icon, label, active }) => (
            <button
              key={label}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active
                  ? "bg-blue-500 text-white shadow-md shadow-blue-200"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-700"
              }`}
            >
              <Icon size={16} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
  
        {/* Upgrade Card */}
        <div className="mx-3 mb-4 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 p-4 text-white text-center">
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center mx-auto mb-2">
            <Zap size={18} className="text-white" />
          </div>
          <p className="font-bold text-sm">Dabang Pro</p>
          <p className="text-xs text-blue-100 mt-0.5 mb-3 leading-tight">
            Get access to all features on schedule
          </p>
          <button className="w-full bg-white text-blue-600 text-xs font-semibold py-1.5 rounded-lg hover:bg-blue-50 transition">
            Get Pro
          </button>
        </div>
      </aside>
    );
  }