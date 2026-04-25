/*
  FILE PURPOSE:
  The main dashboard page showing a summary of all task data.

  WHAT THIS FILE DOES:
  - Uses useMemo to compute metrics (total, done, active, overdue counts)
  - Renders 4 MetricCard components with computed values
  - Renders a simple CSS bar chart grouped by priority
  - useMemo prevents recalculating on unrelated re-renders

  WHEN INTERVIEWER ASKS ABOUT useMemo:
  - "useMemo runs the function and caches the result"
  - "It only recalculates when the dependency array values change"
  - "Here it only recalculates when state.tasks changes"
  - "Without useMemo — these calculations run on EVERY render even if tasks didn't change"
  - "Use useMemo for expensive calculations, not simple ones"

  HOW TO CHANGE FOR INTERVIEW:
  - Add more metric cards: total revenue, pending approvals, etc.
  - Replace CSS bar chart with a proper chart library (recharts, chart.js)
  - Add a date filter dropdown to filter metrics by date range
  - Add a recent activity table below the chart
  - CHANGE: update filter conditions to match your domain statuses
*/

import { useMemo } from "react";
import { useTask } from "../context/TaskContext";
import MetricCard from "../components/MetricCard";

const Dashboard = () => {
  const { state } = useTask();

  /*
    useMemo — computes counts from task list
    Only recalculates when state.tasks changes
    Returns an object with 4 counts
    CHANGE: update filter conditions to match your statuses
    CHANGE: add more metrics like "highPriority", "assignedToMe" etc.
  */
  const metrics = useMemo(() => ({
    total: state.tasks.length,
    done: state.tasks.filter(t => t.status === "done").length,
    active: state.tasks.filter(t => t.status === "active").length,
    overdue: state.tasks.filter(t => t.status === "overdue").length,
    // CHANGE: add more computed values here
  }), [state.tasks]);

  /*
    Second useMemo — computes priority breakdown for the bar chart
    CHANGE: update to match whatever grouping makes sense for your domain
    Example: by category, by assignee, by month
  */
  const priorities = useMemo(() => ({
    high: state.tasks.filter(t => t.priority === "high").length,
    medium: state.tasks.filter(t => t.priority === "medium").length,
    low: state.tasks.filter(t => t.priority === "low").length,
  }), [state.tasks]);

  // used to calculate bar width as percentage
  const maxVal = Math.max(priorities.high, priorities.medium, priorities.low, 1);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      {/* Metric cards grid — CHANGE: add/remove MetricCard components */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {/* CHANGE: update label and color for each card */}
        <MetricCard label="Total Tasks" value={metrics.total} color="blue" />
        <MetricCard label="Completed" value={metrics.done} color="green" />
        <MetricCard label="Active" value={metrics.active} color="yellow" />
        <MetricCard label="Overdue" value={metrics.overdue} color="red" />
      </div>

      {/* CSS Bar Chart — pure Tailwind, no library needed */}
      {/* CHANGE: replace this with recharts BarChart if they want a real chart library */}
      <div className="bg-white rounded-lg p-6 border">
        <h2 className="font-semibold mb-4">Tasks by Priority</h2>
        <div className="space-y-3">
          {[
            { label: "High", value: priorities.high, color: "bg-red-400" },
            { label: "Medium", value: priorities.medium, color: "bg-yellow-400" },
            { label: "Low", value: priorities.low, color: "bg-green-400" },
            // CHANGE: add more bars here for your groupings
          ].map(({ label, value, color }) => (
            <div key={label} className="flex items-center gap-3">
              <span className="w-16 text-sm text-gray-600">{label}</span>
              <div className="flex-1 bg-gray-100 rounded h-6">
                {/* width % = (this value / max value) * 100 */}
                {/* CHANGE: update the formula if your scale is different */}
                <div className={`${color} h-6 rounded`} style={{ width: `${(value / maxVal) * 100}%` }} />
              </div>
              <span className="text-sm font-medium w-4">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;