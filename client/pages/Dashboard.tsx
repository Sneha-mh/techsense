import Layout from "@/components/Layout";
import StudyTimer from "@/components/StudyTimer";
import DailyGoals from "@/components/DailyGoals";
import WeeklyStats from "@/components/WeeklyStats";
import SimpleTabs from "@/components/SimpleTabs";

export default function Dashboard() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  const tabs = [
    {
      id: "today",
      label: "Today",
      content: (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Timer - Takes 2 columns on desktop */}
            <div className="lg:col-span-2">
              <StudyTimer />
            </div>

            {/* Daily Goals - Takes 1 column on desktop */}
            <div className="lg:col-span-1">
              <DailyGoals />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "weekly",
      label: "Weekly View",
      content: <WeeklyStats />,
    },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-primary">Welcome Back!</h1>
          <p className="text-lg text-muted-foreground">{today}</p>
        </div>

        {/* Main Content Tabs */}
        <SimpleTabs tabs={tabs} defaultValue="today" />
      </div>
    </Layout>
  );
}
