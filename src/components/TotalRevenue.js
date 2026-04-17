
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
const revenueData = [
    { day: "Mon", online: 18, offline: 12 },
    { day: "Tue", online: 30, offline: 20 },
    { day: "Wed", online: 22, offline: 28 },
    { day: "Thu", online: 38, offline: 15 },
    { day: "Fri", online: 28, offline: 22 },
    { day: "Sat", online: 35, offline: 18 },
    { day: "Sun", online: 25, offline: 30 },
  ];
export default function TotalRevenue(){
    return <div>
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
    </div>
}