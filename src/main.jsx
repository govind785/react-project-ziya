import React from "react";
import './main.css';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";


const data = [
  { role: "React Developer", applied: 40, shortlisted: 27 },
  { role: "Python Developer", applied: 38, shortlisted: 32 },
  { role: "Java Developer", applied: 43, shortlisted: 35 },
  { role: "UI/UX Designer", applied: 48, shortlisted: 33 },
  { role: "QA Engineer", applied: 40, shortlisted: 34 },
  { role: "Accountant", applied: 35, shortlisted: 30 },
  { role: "Graphic Designer", applied: 47, shortlisted: 30 },
  { role: "DevOps Engineer", applied: 32, shortlisted: 31 },
];

export default function AnalyticsChart() {
  return (
    <div className="analytics-card">
      <div className="header">
        <h3>Analytics</h3>

        <select className="month-select">
          <option>Month</option>
          <option>Week</option>
          <option>Year</option>
        </select>
      </div>

      {/* Scroll wrapper */}
      <div className="chart-scroll">
        <div className="chart-container">
          <ResponsiveContainer width={900} height={300}>
            <BarChart data={data}>
              <XAxis dataKey="role" tick={{ fontSize: 12 }} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="applied" fill="#A3C8FF" name="Applied" />
              <Bar dataKey="shortlisted" fill="#2A7BFF" name="Shortlisted" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
