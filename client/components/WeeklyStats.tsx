import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const WEEKLY_DATA = [
  { day: "Mon", hours: 2.5 },
  { day: "Tue", hours: 3.2 },
  { day: "Wed", hours: 1.8 },
  { day: "Thu", hours: 4.1 },
  { day: "Fri", hours: 2.9 },
  { day: "Sat", hours: 3.5 },
  { day: "Sun", hours: 2.1 },
];

const SUBJECT_BREAKDOWN = [
  { name: "Maths", value: 8, color: "#3B82F6" },
  { name: "Science", value: 7, color: "#10B981" },
  { name: "English", value: 5, color: "#A855F7" },
  { name: "History", value: 4, color: "#F97316" },
  { name: "Geography", value: 3, color: "#06B6D4" },
];

const COLORS = ["#3B82F6", "#FBBF24", "#06B6D4", "#A855F7"];

export default function WeeklyStats() {
  const totalHours = WEEKLY_DATA.reduce((sum, day) => sum + day.hours, 0);
  const averageHours = (totalHours / WEEKLY_DATA.length).toFixed(1);

  return (
    <div className="space-y-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-lg p-6">
          <p className="text-sm font-medium text-muted-foreground mb-2">Total Study Time</p>
          <p className="text-3xl font-bold text-primary">{totalHours.toFixed(1)}h</p>
          <p className="text-xs text-muted-foreground mt-2">This week</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <p className="text-sm font-medium text-muted-foreground mb-2">Daily Average</p>
          <p className="text-3xl font-bold text-accent">{averageHours}h</p>
          <p className="text-xs text-muted-foreground mt-2">Per day</p>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <p className="text-sm font-medium text-muted-foreground mb-2">Longest Streak</p>
          <p className="text-3xl font-bold text-primary">4 days</p>
          <p className="text-xs text-muted-foreground mt-2">Current</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Chart */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-primary mb-4">Study Time by Day</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={WEEKLY_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#f1f5f9",
                  border: "1px solid #cbd5e1",
                  borderRadius: "8px",
                }}
                cursor={{ fill: "#10b98133" }}
              />
              <Bar dataKey="hours" fill="#10B981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Subject Breakdown */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-primary mb-4">Hours by Subject</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={SUBJECT_BREAKDOWN}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name} ${value}h`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {SUBJECT_BREAKDOWN.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
