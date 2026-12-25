import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import {
  mockMonthlyIncome,
  mockLessonsStatus,
  mockTopStudents,
  mockHomeworkStatus,
  mockAvgGradeBySubject,
  mockAttendanceData,
} from '../mocks/statistics.mock';
import './StatisticsPage.css';

const COLORS = {
  green: '#28d745',
  blue: '#789dfc',
  purple: '#b966e5',
  yellow: '#eab308',
  red: '#dc2626',
};

export function StatisticsPage() {
  return (
    <div className="statistics-page">
      <header className="statistics-header">
        <h1>Statistics</h1>
        <p className="statistics-subtitle">Overview of your teaching activity</p>
      </header>

      <div className="statistics-grid">
        <section className="stat-card stat-card--wide">
          <h2>Monthly Income (€)</h2>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={mockMonthlyIncome}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="income"
                stroke={COLORS.green}
                strokeWidth={3}
                dot={{ fill: COLORS.green, r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </section>

        <section className="stat-card stat-card--wide">
          <h2>Lessons: Completed vs Cancelled</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={mockLessonsStatus}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="completed" stackId="a" fill={COLORS.green} />
              <Bar dataKey="cancelled" stackId="a" fill={COLORS.red} />
            </BarChart>
          </ResponsiveContainer>
        </section>

        <section className="stat-card">
          <h2>Top 5 Students</h2>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={mockTopStudents} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" />
              <YAxis type="category" dataKey="name" width={90} />
              <Tooltip />
              <Bar dataKey="lessons" fill={COLORS.blue} radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </section>

        <section className="stat-card">
          <h2>Homework Completion</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={mockHomeworkStatus}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
              >
                <Cell fill={COLORS.green} />
                <Cell fill={COLORS.yellow} />
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </section>

        <section className="stat-card">
          <h2>Average Grade by Subject</h2>
          <ResponsiveContainer width="100%" height={260}>
            <RadarChart data={mockAvgGradeBySubject}>
              <PolarGrid />
              <PolarAngleAxis dataKey="subject" />
              <PolarRadiusAxis domain={[0, 10]} />
              <Radar
                name="Grade"
                dataKey="grade"
                stroke={COLORS.purple}
                fill={COLORS.purple}
                fillOpacity={0.4}
              />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </section>

        <section className="stat-card">
          <h2>Attendance</h2>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={mockAttendanceData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
              >
                <Cell fill={COLORS.green} />
                <Cell fill={COLORS.red} />
                <Cell fill={COLORS.yellow} />
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </section>
      </div>
    </div>
  );
}