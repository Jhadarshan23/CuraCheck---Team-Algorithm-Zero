"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Download, Filter } from "lucide-react"

const categoryData = [
  { category: "Home Remedies", count: 2847, trend: 24 },
  { category: "Supplements", count: 1923, trend: 18 },
  { category: "Diets", count: 1654, trend: -5 },
  { category: "Vaccines", count: 1203, trend: 12 },
  { category: "Drugs", count: 987, trend: 8 },
  { category: "Pandemics", count: 654, trend: 31 },
]

const trendData = [
  { month: "Jan", verified: 2400, disputed: 1200, unverified: 800 },
  { month: "Feb", verified: 2810, disputed: 1398, unverified: 921 },
  { month: "Mar", verified: 2000, disputed: 9800, unverified: 2290 },
  { month: "Apr", verified: 2780, disputed: 3908, unverified: 2000 },
  { month: "May", verified: 1890, disputed: 4800, unverified: 2181 },
  { month: "Jun", verified: 2390, disputed: 3800, unverified: 2500 },
]

const pieData = [
  { name: "Verified True", value: 35, color: "hsl(142 71% 45%)" },
  { name: "Verified False", value: 25, color: "hsl(0 84% 60%)" },
  { name: "Partly True", value: 28, color: "hsl(38 92% 50%)" },
  { name: "Unverified", value: 12, color: "hsl(240 10% 50%)" },
]

const recentClaims = [
  {
    id: 1,
    claim: "Vitamin D deficiency causes depression",
    verdict: "partly-true",
    confidence: 0.78,
    date: "2024-11-28",
    source: "User Submitted",
  },
  {
    id: 2,
    claim: "Coffee causes heart disease",
    verdict: "false",
    confidence: 0.92,
    date: "2024-11-27",
    source: "Social Media",
  },
  {
    id: 3,
    claim: "Masks prevent 95% of COVID transmission",
    verdict: "true",
    confidence: 0.88,
    date: "2024-11-26",
    source: "News Article",
  },
  {
    id: 4,
    claim: "Antibiotics cure all infections",
    verdict: "partly-true",
    confidence: 0.75,
    date: "2024-11-25",
    source: "Forum",
  },
]

const verdictBadge = (verdict: string) => {
  const config = {
    true: "bg-green-500/10 text-green-700 dark:text-green-400",
    false: "bg-red-500/10 text-red-700 dark:text-red-400",
    "partly-true": "bg-amber-500/10 text-amber-700 dark:text-amber-400",
    unverified: "bg-slate-500/10 text-slate-700 dark:text-slate-400",
  }
  return config[verdict] || config.unverified
}

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold">Dashboard</h1>
          <p className="text-foreground/60 mt-1">Professional insights into medical misinformation trends</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
          <Button className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        {[
          { label: "Total Claims Verified", value: "847,234", change: "+12.5%" },
          { label: "Accuracy Rate", value: "94.2%", change: "+2.1%" },
          { label: "Sources Connected", value: "127", change: "+8" },
          { label: "Categories Tracked", value: "42", change: "+3" },
        ].map((kpi, idx) => (
          <Card key={idx} className="border-border/50">
            <CardContent className="pt-6">
              <p className="text-sm text-foreground/60 mb-1">{kpi.label}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold">{kpi.value}</span>
                <span className="text-xs text-green-600 dark:text-green-400">{kpi.change}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Trend Line Chart */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>Verification Trends</CardTitle>
            <CardDescription>Last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "var(--color-foreground)" }}
                />
                <Legend wrapperStyle={{ color: "var(--color-foreground)" }} />
                <Line type="monotone" dataKey="verified" stroke="hsl(142 71% 45%)" strokeWidth={2} />
                <Line type="monotone" dataKey="disputed" stroke="hsl(0 84% 60%)" strokeWidth={2} />
                <Line type="monotone" dataKey="unverified" stroke="hsl(240 10% 50%)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Verdict Distribution Pie Chart */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>Verdict Distribution</CardTitle>
            <CardDescription>Overall results</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "8px",
                  }}
                  labelStyle={{ color: "var(--color-foreground)" }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-4 text-sm">
              {pieData.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-foreground/70">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Breakdown */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>Misinformation by Category</CardTitle>
          <CardDescription>Top categories detected this month</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis
                dataKey="category"
                stroke="var(--color-muted-foreground)"
                angle={-45}
                textAnchor="end"
                height={100}
              />
              <YAxis stroke="var(--color-muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "var(--color-foreground)" }}
              />
              <Bar dataKey="count" fill="var(--color-accent)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Recent Claims Table */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle>Recent Verified Claims</CardTitle>
          <CardDescription>Latest claims processed by CuraCheck</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground/70">Claim</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground/70">Verdict</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground/70">Confidence</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground/70">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground/70">Source</th>
                </tr>
              </thead>
              <tbody>
                {recentClaims.map((claim) => (
                  <tr key={claim.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-4 px-4">{claim.claim}</td>
                    <td className="py-4 px-4">
                      <Badge className={verdictBadge(claim.verdict)}>
                        {claim.verdict === "partly-true"
                          ? "Partly True"
                          : claim.verdict.charAt(0).toUpperCase() + claim.verdict.slice(1)}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-muted rounded-full max-w-12 overflow-hidden">
                          <div className="h-full bg-accent" style={{ width: `${claim.confidence * 100}%` }} />
                        </div>
                        <span className="font-semibold text-accent">{Math.round(claim.confidence * 100)}%</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-foreground/60">{claim.date}</td>
                    <td className="py-4 px-4 text-foreground/60">{claim.source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
