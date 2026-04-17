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
  const satisfactionData = [
    { month: "Jan", last: 40, this: 55 },
    { month: "Feb", last: 55, this: 42 },
    { month: "Mar", last: 35, this: 68 },
    { month: "Apr", last: 60, this: 50 },
    { month: "May", last: 45, this: 72 },
    { month: "Jun", last: 70, this: 58 },
  ];

export default function CustomerSatisfaction (){
    return <div>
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
                  </div>
}