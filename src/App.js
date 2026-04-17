import { useState } from "react";
import {
  LayoutDashboard,
  Trophy,
  ShoppingCart,
  Package,
  BarChart2,
  MessageSquare,
  Settings,
  LogOut,
  Search,
  Globe,
  ChevronDown,
  Upload,
  TrendingUp,
  TrendingDown,
  Users,
  ShoppingBag,
  Star,
  Zap,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Area,
  AreaChart,
  Legend,
} from "recharts";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
const geoUrl =
  "https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson";

// ✅ Highlight countries using NAME (not ISO code)
const highlightedCountries = {
  "United States of America": "#f59e0b",
  Brazil: "#ef4444",
  China: "#8b5cf6",
  India: "#14b8a6",
  "Saudi Arabia": "#10b981",
  "South Africa": "#3b82f6",
  Indonesia: "#22c55e",
};

// ── Data ──────────────────────────────────────────────────────────────────────
const visitorData = [
  { name: "Feb", local: 30, new: 45, unique: 25 },
  { name: "Mar", local: 50, new: 30, unique: 40 },
  { name: "Apr", local: 35, new: 55, unique: 30 },
  { name: "May", local: 60, new: 40, unique: 50 },
  { name: "Jun", local: 45, new: 65, unique: 35 },
  { name: "Jul", local: 70, new: 50, unique: 60 },
  { name: "Aug", local: 55, new: 75, unique: 45 },
];

const revenueData = [
  { day: "Mon", online: 18, offline: 12 },
  { day: "Tue", online: 30, offline: 20 },
  { day: "Wed", online: 22, offline: 28 },
  { day: "Thu", online: 38, offline: 15 },
  { day: "Fri", online: 28, offline: 22 },
  { day: "Sat", online: 35, offline: 18 },
  { day: "Sun", online: 25, offline: 30 },
];

const satisfactionData = [
  { month: "Jan", last: 40, this: 55 },
  { month: "Feb", last: 55, this: 42 },
  { month: "Mar", last: 35, this: 68 },
  { month: "Apr", last: 60, this: 50 },
  { month: "May", last: 45, this: 72 },
  { month: "Jun", last: 70, this: 58 },
];

const targetData = [
  { month: "Jan", reality: 6, target: 5 },
  { month: "Feb", reality: 8, target: 6 },
  { month: "Mar", reality: 5, target: 7 },
  { month: "Apr", reality: 9, target: 7 },
  { month: "May", reality: 7, target: 8 },
  { month: "Jun", reality: 10, target: 8 },
  { month: "Jul", reality: 8, target: 9 },
];

const volumeData = [
  { level: "L1", vol: 4, svc: 3 },
  { level: "L2", vol: 7, svc: 5 },
  { level: "L3", vol: 5, svc: 8 },
  { level: "L4", vol: 9, svc: 6 },
  { level: "L5", vol: 6, svc: 10 },
];

const topProducts = [
  {
    rank: "01",
    name: "Home Decor Range",
    popularity: 75,
    sales: "40%",
    color: "#6366f1",
  },
  {
    rank: "02",
    name: "Disney Princess Pink Bag W",
    popularity: 55,
    sales: "28%",
    color: "#10b981",
  },
  {
    rank: "03",
    name: "Bathroom Essentials",
    popularity: 40,
    sales: "18%",
    color: "#f59e0b",
  },
  {
    rank: "04",
    name: "Apple W Series 3",
    popularity: 25,
    sales: "14%",
    color: "#ef4444",
  },
];

// ── Sidebar ───────────────────────────────────────────────────────────────────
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

function Sidebar() {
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

// ── Stat Card ─────────────────────────────────────────────────────────────────
function StatCard({ value, label, change, positive, icon: Icon, color }) {
  return (
    <div className={`flex-1 rounded-2xl p-4 flex flex-col gap-1 ${color}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-2xl font-bold text-gray-800">{value}</p>
          <p className="text-xs text-gray-500 mt-0.5">{label}</p>
        </div>
        <div className="w-8 h-8 rounded-full flex items-center justify-center bg-white/60">
          <Icon size={15} className="text-gray-600" />
        </div>
      </div>
      <div
        className={`flex items-center gap-1 text-xs font-medium mt-1 ${
          positive ? "text-green-600" : "text-red-500"
        }`}
      >
        {positive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
        <span>{change} from yesterday</span>
      </div>
    </div>
  );
}

// ── Chart Card ────────────────────────────────────────────────────────────────
function ChartCard({ title, children, className = "" }) {
  return (
    <div
      className={`bg-white rounded-2xl p-4 shadow-sm border border-gray-50 ${className}`}
    >
      <h3 className="text-sm font-semibold text-gray-700 mb-3">{title}</h3>
      {children}
    </div>
  );
}

// ── Country Map (SVG simplified world blobs) ──────────────────────────────────
function CountryMap() {
  return (
    <div>
      <h2 style={{ fontSize: "20px", fontWeight: "600", marginBottom: "16px" }}>
        Sales Mapping by Country
      </h2>

      <ComposableMap projectionConfig={{ scale: 140 }}>
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const countryName = geo.properties.name;
              const fillColor = highlightedCountries[countryName] || "#e5e7eb";

              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={fillColor}
                  stroke="#ffffff"
                  style={{
                    default: { outline: "none" },
                    hover: { fill: "#111827", outline: "none" },
                    pressed: { outline: "none" },
                  }}
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>
    </div>
  );
}

// ── Main Dashboard ─────────────────────────────────────────────────────────────
export default function SalesDashboard() {
  const [activeNav, setActiveNav] = useState("Dashboard");

  return (
    <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-800">Dashboard</h1>
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 w-52">
              <Search size={13} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search here..."
                className="bg-transparent text-xs text-gray-600 outline-none placeholder-gray-400 w-full"
              />
            </div>
            {/* Language */}
            <button className="flex items-center gap-1.5 text-xs text-gray-600 border border-gray-200 rounded-xl px-3 py-2 bg-gray-50">
              <Globe size={13} />
              <span>Eng (US)</span>
              <ChevronDown size={11} />
            </button>
            {/* Avatar */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-white text-xs font-bold">
                M
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-700 leading-none">
                  Muafiq
                </p>
                <p className="text-xs text-gray-400 leading-none mt-0.5">
                  Admin
                </p>
              </div>
              <ChevronDown size={11} className="text-gray-400" />
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Row 1: Today's Sales + Visitor Insights */}
          <div className="flex gap-4">
            {/* Today's Sales */}
            <div className="flex-1 bg-white rounded-2xl p-4 shadow-sm border border-gray-50">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-sm font-semibold text-gray-700">
                    Today's Sales
                  </h3>
                  <p className="text-xs text-gray-400">Sales Summary</p>
                </div>
                <button className="flex items-center gap-1.5 text-xs font-medium text-gray-500 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition">
                  <Upload size={11} />
                  Export
                </button>
              </div>
              <div className="flex gap-3">
                <StatCard
                  value="$1k"
                  label="Total Sales"
                  change="↑19%"
                  positive
                  icon={ShoppingBag}
                  color="bg-rose-50"
                />
                <StatCard
                  value="300"
                  label="Total Order"
                  change="+15%"
                  positive
                  icon={ShoppingCart}
                  color="bg-amber-50"
                />
                <StatCard
                  value="5"
                  label="Product Sold"
                  change="+1.2%"
                  positive
                  icon={Package}
                  color="bg-green-50"
                />
                <StatCard
                  value="8"
                  label="New Customers"
                  change="-0.5%"
                  positive={false}
                  icon={Users}
                  color="bg-purple-50"
                />
              </div>
            </div>

            {/* Visitor Insights */}
            <ChartCard title="Visitor Insights" className="w-72">
              <ResponsiveContainer width="100%" height={100}>
                <LineChart data={visitorData}>
                  <Line
                    type="monotone"
                    dataKey="local"
                    stroke="#6366f1"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="new"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="unique"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Tooltip
                    contentStyle={{
                      fontSize: 10,
                      borderRadius: 8,
                      border: "none",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
              <div className="flex items-center gap-3 mt-2">
                {[
                  ["#6366f1", "Local Customers"],
                  ["#10b981", "New Customers"],
                  ["#f59e0b", "Unique Customers"],
                ].map(([c, l]) => (
                  <div key={l} className="flex items-center gap-1">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: c }}
                    />
                    <span
                      className="text-xs text-gray-400"
                      style={{ fontSize: 9 }}
                    >
                      {l}
                    </span>
                  </div>
                ))}
              </div>
            </ChartCard>
          </div>

          {/* Row 2: Total Revenue + Customer Satisfaction + Target vs Reality */}
          <div className="flex gap-4">
            {/* Total Revenue */}
            <ChartCard title="Total Revenue" className="flex-1">
              <ResponsiveContainer width="100%" height={120}>
                <BarChart data={revenueData} barSize={10} barGap={2}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#f1f5f9"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 10, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      fontSize: 10,
                      borderRadius: 8,
                      border: "none",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                  />
                  <Bar dataKey="online" fill="#6366f1" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="offline" fill="#e0e7ff" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <div className="flex gap-4 mt-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-500" />
                  <span className="text-xs text-gray-400">Online Sales</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-100" />
                  <span className="text-xs text-gray-400">Offline Sales</span>
                </div>
              </div>
            </ChartCard>

            {/* Customer Satisfaction */}
            <ChartCard title="Customer Satisfaction" className="flex-1">
              <ResponsiveContainer width="100%" height={120}>
                <AreaChart data={satisfactionData}>
                  <defs>
                    <linearGradient id="lastGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="thisGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#f1f5f9"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 10, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      fontSize: 10,
                      borderRadius: 8,
                      border: "none",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="last"
                    stroke="#6366f1"
                    fill="url(#lastGrad)"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Area
                    type="monotone"
                    dataKey="this"
                    stroke="#10b981"
                    fill="url(#thisGrad)"
                    strokeWidth={2}
                    dot={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
              <div className="flex gap-4 mt-2">
                <div>
                  <p className="text-xs text-gray-400">Last Month</p>
                  <p className="text-sm font-bold text-gray-700">$3,004</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400">This Month</p>
                  <p className="text-sm font-bold text-gray-700">$4,504</p>
                </div>
              </div>
            </ChartCard>

            {/* Target vs Reality */}
            <ChartCard title="Target vs Reality" className="flex-1">
              <ResponsiveContainer width="100%" height={120}>
                <BarChart data={targetData} barSize={8} barGap={2}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#f1f5f9"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 10, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      fontSize: 10,
                      borderRadius: 8,
                      border: "none",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                  />
                  <Bar
                    dataKey="reality"
                    fill="#f59e0b"
                    radius={[4, 4, 0, 0]}
                    name="Reality Sales"
                  />
                  <Bar
                    dataKey="target"
                    fill="#fde68a"
                    radius={[4, 4, 0, 0]}
                    name="Target Sales"
                  />
                </BarChart>
              </ResponsiveContainer>
              <div className="flex gap-4 mt-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  <div>
                    <p
                      className="text-xs text-gray-400"
                      style={{ fontSize: 9 }}
                    >
                      Reality Sales
                    </p>
                    <p className="text-xs font-bold text-gray-700">8,823</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-200" />
                  <div>
                    <p
                      className="text-xs text-gray-400"
                      style={{ fontSize: 9 }}
                    >
                      Target Sales
                    </p>
                    <p className="text-xs font-bold text-gray-700">9,340</p>
                  </div>
                </div>
              </div>
            </ChartCard>
          </div>

          {/* Row 3: Top Products + Sales Map + Volume vs Service */}
          <div className="flex gap-4">
            {/* Top Products */}
            <ChartCard title="Top Products" className="flex-1">
              <div className="space-y-3">
                <div className="grid grid-cols-3 text-xs text-gray-400 mb-1">
                  <span>#</span>
                  <span>Name</span>
                  <div className="flex justify-between">
                    <span>Popularity</span>
                    <span>Sales</span>
                  </div>
                </div>
                {topProducts.map((p) => (
                  <div
                    key={p.rank}
                    className="grid grid-cols-3 items-center gap-2"
                  >
                    <span className="text-xs font-bold text-gray-400">
                      {p.rank}
                    </span>
                    <span className="text-xs text-gray-600 truncate">
                      {p.name}
                    </span>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${p.popularity}%`,
                            backgroundColor: p.color,
                          }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-gray-600 w-8 text-right">
                        {p.sales}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </ChartCard>

            {/* Sales Mapping by Country */}
            <ChartCard title="Sales Mapping by Country" className="flex-1">
              <CountryMap />
            </ChartCard>

            {/* Volume vs Service Level */}
            <ChartCard title="Volume vs Service Level" className="flex-1">
              <ResponsiveContainer width="100%" height={130}>
                <BarChart data={volumeData} barSize={12} barGap={2}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#f1f5f9"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="level"
                    tick={{ fontSize: 10, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      fontSize: 10,
                      borderRadius: 8,
                      border: "none",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                  />
                  <Bar
                    dataKey="vol"
                    fill="#6366f1"
                    radius={[4, 4, 0, 0]}
                    name="Volume"
                  />
                  <Bar
                    dataKey="svc"
                    fill="#a5b4fc"
                    radius={[4, 4, 0, 0]}
                    name="Service"
                  />
                </BarChart>
              </ResponsiveContainer>
              <div className="flex gap-4 mt-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-500" />
                  <span className="text-xs text-gray-400">Volume</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-300" />
                  <span className="text-xs text-gray-400">Service Level</span>
                </div>
              </div>
            </ChartCard>
          </div>
        </main>
      </div>
    </div>
  );
}
