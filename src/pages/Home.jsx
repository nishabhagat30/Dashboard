import { useMemo } from "react";
import { useAuth } from "../context/AuthContext";
import { leads, events, persons } from "../data/mockData";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
  LineChart, Line, AreaChart, Area
} from "recharts";

// ── MUI ──
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";

// ── MUI Icons ──
import EventIcon from "@mui/icons-material/Event";
import PeopleIcon from "@mui/icons-material/People";
import LeaderboardIcon from "@mui/icons-material/Leaderboard";
import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

const COLORS = ["#3b82f6", "#8b5cf6", "#10b981", "#f59e0b", "#ef4444", "#06b6d4"];
const STATUS_COLORS = {
  Interested: "#10b981",
  "Follow Up": "#f59e0b",
  Converted: "#8b5cf6",
  "Not Interested": "#94a3b8",
};

// ── Stat Card ──
function StatCard({ icon, label, value, sub, color, gradient }) {
  return (
    <Card elevation={0} sx={{
      borderRadius: 3,
      border: "1px solid #f1f5f9",
      background: gradient || "#fff",
      flex: 1,
      minWidth: 160,
      transition: "all 0.2s",
      "&:hover": { boxShadow: "0 8px 24px rgba(0,0,0,0.08)", transform: "translateY(-2px)" }
    }}>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
          <Avatar sx={{ bgcolor: color + "20", color: color, width: 44, height: 44 }}>
            {icon}
          </Avatar>
          {sub && (
            <Chip label={sub} size="small" sx={{ fontSize: 10, bgcolor: color + "10", color: color, border: "none" }} />
          )}
        </Box>
        <Typography variant="h4" fontWeight={700} color="#1e293b">{value}</Typography>
        <Typography variant="body2" color="text.secondary" mt={0.5}>{label}</Typography>
      </CardContent>
    </Card>
  )
}

// ── Section Title ──
function SectionTitle({ title, sub }) {
  return (
    <Box mb={2}>
      <Typography variant="subtitle1" fontWeight={600} color="#1e293b">{title}</Typography>
      {sub && <Typography variant="caption" color="text.secondary">{sub}</Typography>}
    </Box>
  )
}

// ── Chart Card ──
function ChartCard({ children, title, sub, span = 1 }) {
  return (
    <Card elevation={0} sx={{
      borderRadius: 3,
      border: "1px solid #f1f5f9",
      gridColumn: span === 2 ? "span 2" : "span 1",
      "&:hover": { boxShadow: "0 4px 16px rgba(0,0,0,0.06)" },
      transition: "box-shadow 0.2s"
    }}>
      <CardContent sx={{ p: 3 }}>
        <SectionTitle title={title} sub={sub} />
        {children}
      </CardContent>
    </Card>
  )
}

export default function Dashboard() {
  const { user } = useAuth();

  const companyPersonIds = useMemo(() =>
    persons.filter(p => p.companyId === user?.companyId).map(p => p.id),
    [user]
  );

  const companyLeads = useMemo(() =>
    leads.filter(l => companyPersonIds.includes(l.personId)),
    [companyPersonIds]
  );

  const companyEvents = useMemo(() =>
    [...new Set(companyLeads.map(l => l.eventId))]
      .map(id => events.find(e => e.id === id))
      .filter(Boolean),
    [companyLeads]
  );

  // ── Stat values ──
  const totalEvents = companyEvents.length
  const totalVisitors = companyLeads.length
  const totalLeads = companyLeads.length
  const hotLeads = companyLeads.filter(l => l.leadStatus === "Hot").length
  const converted = companyLeads.filter(l => l.status === "Converted").length

  // ── Event wise visitor count ──
  const eventWiseData = companyEvents.map(ev => ({
    name: ev.name.length > 10 ? ev.name.slice(0, 10) + "…" : ev.name,
    fullName: ev.name,
    visitors: companyLeads.filter(l => l.eventId === ev.id).length,
    hot: companyLeads.filter(l => l.eventId === ev.id && l.leadStatus === "Hot").length,
  }))

  // ── Location wise leads ──
  const locationMap = {}
  companyLeads.forEach(l => {
    locationMap[l.location] = (locationMap[l.location] || 0) + 1
  })
  const locationData = Object.entries(locationMap).map(([name, value]) => ({ name, value }))

  // ── Lead status breakdown ──
  const statusMap = {}
  companyLeads.forEach(l => {
    statusMap[l.status] = (statusMap[l.status] || 0) + 1
  })
  const statusData = Object.entries(statusMap).map(([name, value]) => ({ name, value }))

  // ── Leads over time (by date) ──
  const dateMap = {}
  companyLeads.forEach(l => {
    const month = l.date?.slice(0, 7)
    if (month) dateMap[month] = (dateMap[month] || 0) + 1
  })
  const timeData = Object.entries(dateMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, leads]) => ({ month: month.slice(5) + "/" + month.slice(2, 4), leads }))

  // ── Lead quality ──
  const leadQuality = [
    { name: "Hot", value: companyLeads.filter(l => l.leadStatus === "Hot").length, color: "#ef4444" },
    { name: "Warm", value: companyLeads.filter(l => l.leadStatus === "Warm").length, color: "#f59e0b" },
    { name: "Cold", value: companyLeads.filter(l => l.leadStatus === "Cold").length, color: "#3b82f6" },
  ]

  // ── Recent leads ──
  const recentLeads = [...companyLeads]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5)

  const getEventName = (id) => events.find(e => e.id === id)?.name || "Unknown"

  const statusColor = {
    Interested: { bg: "#dcfce7", color: "#16a34a" },
    "Follow Up": { bg: "#fef9c3", color: "#ca8a04" },
    Converted: { bg: "#ede9fe", color: "#7c3aed" },
    "Not Interested": { bg: "#f1f5f9", color: "#64748b" },
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <Box sx={{ bgcolor: "#1e293b", color: "#fff", p: 1.5, borderRadius: 2, fontSize: 12 }}>
          <Typography variant="caption" display="block" fontWeight={600}>{label}</Typography>
          {payload.map((p, i) => (
            <Typography key={i} variant="caption" display="block" sx={{ color: p.color }}>
              {p.name}: {p.value}
            </Typography>
          ))}
        </Box>
      )
    }
    return null
  }

  return (
    <Box sx={{ pb: 4 }}>

      {/* ── Stat Cards ── */}
      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mb: 4 }}>
        <StatCard icon={<EventIcon />} label="Total Events" value={totalEvents} sub="Active" color="#3b82f6" />
        <StatCard icon={<PeopleIcon />} label="Total Visitors" value={totalVisitors} sub="All time" color="#8b5cf6" />
        <StatCard icon={<LeaderboardIcon />} label="Total Leads" value={totalLeads} sub="Collected" color="#10b981" />
        <StatCard icon={<LocalFireDepartmentIcon />} label="Hot Leads" value={hotLeads} sub="High priority" color="#ef4444" />
        <StatCard icon={<CheckCircleIcon />} label="Converted" value={converted} sub="Closed" color="#f59e0b" />
      </Box>

      {/* ── Charts Grid Row 1 ── */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 3, mb: 3 }}>

        {/* Event wise visitor count — Bar */}
        <ChartCard title="Event-wise Visitor Count" sub="Leads collected per event">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={eventWiseData} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="visitors" name="Visitors" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              <Bar dataKey="hot" name="Hot Leads" fill="#ef4444" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Lead quality — Donut */}
        <ChartCard title="Lead Quality Breakdown" sub="Hot / Warm / Cold distribution">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={leadQuality}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={95}
                paddingAngle={4}
                dataKey="value"
              >
                {leadQuality.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend iconType="circle" iconSize={8} formatter={(v) => <span style={{ fontSize: 12, color: "#64748b" }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

      </Box>

      {/* ── Charts Grid Row 2 ── */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "2fr 1fr" }, gap: 3, mb: 3 }}>

        {/* Leads over time — Area */}
        <ChartCard title="Leads Over Time" sub="Monthly lead collection trend">
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={timeData}>
              <defs>
                <linearGradient id="leadGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="leads" name="Leads" stroke="#3b82f6" strokeWidth={2.5} fill="url(#leadGrad)" dot={{ r: 4, fill: "#3b82f6" }} activeDot={{ r: 6 }} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Location wise — Pie */}
        <ChartCard title="Location-wise Leads" sub="Lead density by city">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={locationData}
                cx="50%"
                cy="45%"
                outerRadius={75}
                paddingAngle={3}
                dataKey="value"
              >
                {locationData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend iconType="circle" iconSize={8} formatter={(v) => <span style={{ fontSize: 11, color: "#64748b" }}>{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

      </Box>

      {/* ── Bottom Row ── */}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, gap: 3 }}>

        {/* Lead Status breakdown table */}
        <ChartCard title="Lead Status Summary" sub="Conversion pipeline overview">
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            {statusData.map((s, i) => {
              const pct = Math.round((s.value / totalLeads) * 100)
              const sc = statusColor[s.name] || { bg: "#f1f5f9", color: "#64748b" }
              return (
                <Box key={s.name}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.5 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: COLORS[i % COLORS.length] }} />
                      <Typography variant="body2" color="#475569">{s.name}</Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Typography variant="body2" fontWeight={600} color="#1e293b">{s.value}</Typography>
                      <Chip label={`${pct}%`} size="small" sx={{ fontSize: 10, height: 18, bgcolor: sc.bg, color: sc.color }} />
                    </Box>
                  </Box>
                  <Box sx={{ height: 6, bgcolor: "#f1f5f9", borderRadius: 3, overflow: "hidden" }}>
                    <Box sx={{ height: "100%", width: `${pct}%`, bgcolor: COLORS[i % COLORS.length], borderRadius: 3, transition: "width 0.6s ease" }} />
                  </Box>
                </Box>
              )
            })}
          </Box>
        </ChartCard>

        {/* Recent Leads */}
        <ChartCard title="Recent Leads" sub="Latest 5 leads collected">
          <Box sx={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {recentLeads.map((lead, i) => (
              <Box key={lead.id}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2, py: 1.5 }}>
                  <Avatar sx={{ width: 34, height: 34, bgcolor: COLORS[i % COLORS.length] + "20", color: COLORS[i % COLORS.length], fontSize: 13, fontWeight: 700 }}>
                    {lead.name.charAt(0)}
                  </Avatar>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="body2" fontWeight={600} color="#1e293b" noWrap>{lead.name}</Typography>
                    <Typography variant="caption" color="text.secondary" noWrap>{lead.company} · {getEventName(lead.eventId)}</Typography>
                  </Box>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <LocationOnIcon sx={{ fontSize: 12, color: "#94a3b8" }} />
                    <Typography variant="caption" color="text.secondary">{lead.location}</Typography>
                  </Box>
                </Box>
                {i < recentLeads.length - 1 && <Divider sx={{ borderColor: "#f8fafc" }} />}
              </Box>
            ))}
          </Box>
        </ChartCard>

      </Box>
    </Box>
  )
}