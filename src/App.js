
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
  Bell,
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

import Sidebar from "./components/Sidebar";
import CountryMap from "./components/CountryMap";
import VolumeServiceCard from "./components/VolumeServiceCard";
import CustomerSatisfaction from "./components/CustomerSatisfaction";
import TotalRevenue from "./components/TotalRevenue";


// ── Data ──────────────────────────────────────────────────────────────────────
const visitorData = [
  { name: "Jan",  loyal: 330, new: 255, unique: 270 },
  { name: "Feb",  loyal: 340, new: 240, unique: 355 },
  { name: "Mar",  loyal: 310, new: 170, unique: 365 },
  { name: "Apr",  loyal: 220, new: 130, unique: 330 },
  { name: "May",  loyal: 200, new: 185, unique: 210 },
  { name: "Jun",  loyal: 230, new: 280, unique: 215 },
  { name: "Jul",  loyal: 300, new: 340, unique: 280 },
  { name: "Aug",  loyal: 310, new: 360, unique: 300 },
  { name: "Sept", loyal: 320, new: 310, unique: 315 },
  { name: "Oct",  loyal: 280, new: 240, unique: 295 },
  { name: "Nov",  loyal: 200, new: 160, unique: 230 },
  { name: "Des",  loyal: 145, new: 140, unique: 200 },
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


const bars = [
  { total: 100, volumePct: 55 },
  { total: 90, volumePct: 60 },
  { total: 75, volumePct: 65 },
  { total: 60, volumePct: 58 },
  { total: 40, volumePct: 50 },
  { total: 48, volumePct: 55 },
];

// ── Main Dashboard ─────────────────────────────────────────────────────────────
export default function SalesDashboard() {

  return (
    <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">
     <Sidebar/>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between">
  
  {/* Left - Title */}
  <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>

  {/* Center - Search */}
  <div className="flex items-center gap-2 bg-gray-50 rounded-full px-4 py-2 w-72">
    <Search size={14} className="text-blue-500" />
    <input
      type="text"
      placeholder="Search here..."
      className="bg-transparent text-sm text-gray-500 outline-none placeholder-gray-400 w-full"
    />
  </div>

  {/* Right - Language + Bell + User */}
  <div className="flex items-center gap-4">

    {/* Language */}
    <button className="flex items-center gap-1.5 text-sm text-gray-600">
      <span>🇺🇸</span>
      <span>Eng (US)</span>
      <ChevronDown size={12} className="text-gray-400" />
    </button>

    {/* Bell with red dot */}
    <div className="relative">
      <Bell size={18} className="text-yellow-400" />
      <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
    </div>

    {/* Avatar + Name */}
    <div className="flex items-center gap-2">
      <img
        src="https://i.pravatar.cc/150?img=8"
        alt="Musfiq"
        className="w-8 h-8 rounded-full object-cover"
      />
      <div>
        <p className="text-xs font-semibold text-gray-800 leading-none">Musfiq</p>
        <p className="text-xs text-gray-400 leading-none mt-0.5">Admin</p>
      </div>
      <ChevronDown size={12} className="text-gray-400" />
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
          <CartesianGrid vertical={false} stroke="#f1f5f9" />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 11, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[0, 400]}
            ticks={[0, 100, 200, 300, 400]}
            tick={{ fontSize: 11, fill: "#94a3b8" }}
            axisLine={false}
            tickLine={false}
          />
          
           <Line type="natural" dataKey="loyal"  name="Loyal Customers"  stroke="#a855f7" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
          <Line type="natural" dataKey="new"    name="New Customers"    stroke="#ef4444" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: "#ef4444" }} />
          <Line type="natural" dataKey="unique" name="Unique Customers" stroke="#22c55e" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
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
             
              <TotalRevenue/>
            </ChartCard>

            {/* Customer Satisfaction */}
            <ChartCard title="Customer Satisfaction" className="flex-1">
             
              <CustomerSatisfaction/>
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
                  <VolumeServiceCard/>
            </ChartCard>
          </div>
        </main>
      </div>
    </div>
  );
}
