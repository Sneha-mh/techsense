import Layout from "@/components/Layout";
import ImprovementSuggestions from "@/components/ImprovementSuggestions";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";
import { AlertCircle, TrendingUp, Award } from "lucide-react";

const MONTHLY_DATA = [
  { week: "Week 1", hours: 8.5, goal: 10 },
  { week: "Week 2", hours: 9.2, goal: 10 },
  { week: "Week 3", hours: 7.1, goal: 10 },
  { week: "Week 4", hours: 10.5, goal: 10 },
];

const SUBJECT_PERFORMANCE = [
  { subject: "Maths", score: 82, progress: 82 },
  { subject: "Science", score: 88, progress: 88 },
  { subject: "English", score: 75, progress: 75 },
  { subject: "History", score: 68, progress: 68 },
  { subject: "Geography", score: 72, progress: 72 },
];


export default function Reports() {
  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-primary">Learning Reports</h1>
          <p className="text-lg text-muted-foreground">
            Track your progress and identify areas for improvement
          </p>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <Award className="w-5 h-5 text-accent" />
              <p className="text-sm font-medium text-muted-foreground">
                Overall Score
              </p>
            </div>
            <p className="text-3xl font-bold text-primary">78/100</p>
            <p className="text-xs text-muted-foreground mt-2">
              Based on all subjects
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-5 h-5 text-accent" />
              <p className="text-sm font-medium text-muted-foreground">
                Study Streak
              </p>
            </div>
            <p className="text-3xl font-bold text-primary">12 days</p>
            <p className="text-xs text-muted-foreground mt-2">Keep it going!</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-2">
              <AlertCircle className="w-5 h-5 text-accent" />
              <p className="text-sm font-medium text-muted-foreground">
                Topics Needing Work
              </p>
            </div>
            <p className="text-3xl font-bold text-primary">3</p>
            <p className="text-xs text-muted-foreground mt-2">
              Review recommendations
            </p>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Progress */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-primary mb-4">
              Monthly Progress
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={MONTHLY_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="week" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#f1f5f9",
                    border: "1px solid #cbd5e1",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="hours" fill="#10B981" radius={[8, 8, 0, 0]} />
                <Bar dataKey="goal" fill="#334155" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Subject Performance Radar */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-primary mb-4">
              Subject Performance
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={SUBJECT_PERFORMANCE}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="subject" stroke="#94a3b8" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#94a3b8" />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#10B981"
                  fill="#10B981"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Areas Needing Improvement */}
        <div className="bg-card border border-border rounded-lg p-6">
          <ImprovementSuggestions />
        </div>

        {/* Weekly Breakdown */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold text-primary mb-4">
            Study Consistency Trend
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={MONTHLY_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="week" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#f1f5f9",
                  border: "1px solid #cbd5e1",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="hours"
                stroke="#10B981"
                strokeWidth={2}
                dot={{ fill: "#10B981", r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line
                type="monotone"
                dataKey="goal"
                stroke="#334155"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={{ fill: "#334155", r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Layout>
  );
}
