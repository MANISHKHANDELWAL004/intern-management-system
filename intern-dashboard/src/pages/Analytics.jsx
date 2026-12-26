
import React, { useEffect, useState } from "react";
import axios from "../api";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
  CartesianGrid, Area, AreaChart,
} from "recharts";
import "./Analytics.css";

const COLORS = {
  completed: "green",
  pending: "red",
  bar: "blue",
  line: "purple",
};


const normalize = (s) => s?.toString().trim().toUpperCase();

function StatCard({ icon, label, value, color, delay }) {
  return (
    <div className="stat-card" style={{ animationDelay: delay, borderTop: `3px solid ${color}` }}>
      <div className="stat-icon" style={{ background: color + "20", color }}>{icon}</div>
      <div className="stat-info">
        <span className="stat-value">{value}</span>
        <span className="stat-label">{label}</span>
      </div>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="tooltip-label">{label}</p>
        <p className="tooltip-value">{payload[0].value} tasks</p>
      </div>
    );
  }
  return null;
};

function Analytics() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

 
  useEffect(() => {
    const fetchData = () => {
      axios.get("/tasks", { params: { page: 0, size: 100 } })
        .then((res) => {
          const data = Array.isArray(res.data) ? res.data : res.data.content;
          setTasks(data || []);
        })
        .catch(() => {
          setTasks([]);
        })
        .finally(() => setLoading(false));
    };

    fetchData();

 
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);

  }, []);


  const tasksPerDay = {};
  tasks.forEach((task) => {
    const date = task.createdAt
      ? new Date(task.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })
      : "Unknown";
    tasksPerDay[date] = (tasksPerDay[date] || 0) + 1;
  });

  const barData = Object.keys(tasksPerDay).map((date) => ({
    name: date,
    tasks: tasksPerDay[date],
  }));


  const stats = tasks.reduce((acc, t) => {
    const status = normalize(t.status);

    if (status === "COMPLETED") acc.completed++;
    else if (status === "PENDING") acc.pending++;

    return acc;
  }, { completed: 0, pending: 0 });

  const completed = stats.completed;
  const pending = stats.pending;
  const total = tasks.length;
  const completionRate = total ? Math.round((completed / total) * 100) : 0;

  const pieData = [
    { name: "COMPLETED", value: completed },
    { name: "PENDING", value: pending },
  ];



  if (loading) {
    return (
      <div className="analytics-loading">
        <div className="loading-spinner" />
        <p>Loading analytics...</p>
      </div>
    );
  }

  return (
    <div className="analytics-page">

      <div className="analytics-header">
        <div>
          <h2 className="analytics-title">📊 Live Analytics</h2>
          <p className="analytics-subtitle">Real-time task performance overview</p>
        </div>
        <div className="analytics-badge">Live</div>
      </div>


      <div className="stat-cards-grid">
        <StatCard icon="📋" label="Total Tasks" value={total} color="#7c3aed" delay="0ms" />
        <StatCard icon="✅" label="Completed" value={completed} color="#10b981" delay="80ms" />
        <StatCard icon="⏳" label="Pending" value={pending} color="#f43f5e" delay="160ms" />
        <StatCard icon="🎯" label="Completion Rate" value={`${completionRate}%`} color="#f59e0b" delay="240ms" />
      </div>


      <div className="charts-row">

 
        <div className="chart-card">
          <h3 className="chart-title">Tasks per Day</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="tasks" fill={COLORS.bar} />
            </BarChart>
          </ResponsiveContainer>
        </div>

      
        <div className="chart-card pie-card">
          <h3 className="chart-title">Status Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pieData} dataKey="value" cx="50%" cy="50%" innerRadius={55} outerRadius={85}>
                {pieData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={entry.name === "COMPLETED" ? COLORS.completed : COLORS.pending}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>

          <div className="pie-center-label">
            <span className="pie-rate">{completionRate}%</span>
            <span className="pie-rate-label">done</span>
          </div>
        </div>

      </div>

      <div className="chart-card chart-full">
        <h3 className="chart-title">Progress Trend</h3>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="tasks" stroke={COLORS.line} fillOpacity={0.2} fill={COLORS.line} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}

export default Analytics;