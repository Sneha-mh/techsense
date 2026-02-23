import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Trash2 } from "lucide-react";

interface Goal {
  id: string;
  title: string;
  subject: string;
  completed: boolean;
  targetMinutes: number;
}

const DEFAULT_GOALS: Goal[] = [
  {
    id: "1",
    title: "Solve calculus problems - Chapter 5",
    subject: "Maths",
    completed: false,
    targetMinutes: 60,
  },
  {
    id: "2",
    title: "Study periodic table and elements",
    subject: "Science",
    completed: false,
    targetMinutes: 45,
  },
  {
    id: "3",
    title: "Read and analyze literature chapter",
    subject: "English",
    completed: false,
    targetMinutes: 30,
  },
  {
    id: "4",
    title: "Review World War II timeline",
    subject: "History",
    completed: false,
    targetMinutes: 40,
  },
];

export default function DailyGoals() {
  const [goals, setGoals] = useState<Goal[]>(DEFAULT_GOALS);
  const [newGoalTitle, setNewGoalTitle] = useState("");

  const toggleGoal = (id: string) => {
    setGoals(
      goals.map((goal) =>
        goal.id === id ? { ...goal, completed: !goal.completed } : goal
      )
    );
  };

  const deleteGoal = (id: string) => {
    setGoals(goals.filter((goal) => goal.id !== id));
  };

  const addGoal = () => {
    if (newGoalTitle.trim()) {
      const newGoal: Goal = {
        id: Date.now().toString(),
        title: newGoalTitle,
        subject: "General",
        completed: false,
        targetMinutes: 30,
      };
      setGoals([...goals, newGoal]);
      setNewGoalTitle("");
    }
  };

  const completedCount = goals.filter((g) => g.completed).length;
  const completionPercentage =
    goals.length > 0 ? Math.round((completedCount / goals.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-primary">Today's Goals</h2>
          <div className="text-sm font-semibold text-accent">
            {completionPercentage}% Complete
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-card rounded-full h-2">
          <div
            className="bg-accent h-2 rounded-full transition-all duration-300"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
      </div>

      {/* Goals List */}
      <div className="space-y-3">
        {goals.map((goal) => (
          <div
            key={goal.id}
            className="flex items-center gap-4 p-4 bg-card rounded-lg border border-border hover:border-accent/30 transition-colors"
          >
            <Checkbox
              checked={goal.completed}
              onCheckedChange={() => toggleGoal(goal.id)}
              className="w-5 h-5"
            />
            <div className="flex-1">
              <p
                className={`font-medium ${
                  goal.completed
                    ? "line-through text-muted-foreground"
                    : "text-foreground"
                }`}
              >
                {goal.title}
              </p>
              <div className="flex gap-2 mt-1">
                <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                  {goal.subject}
                </span>
                <span className="text-xs text-muted-foreground">
                  {goal.targetMinutes} min
                </span>
              </div>
            </div>
            <button
              onClick={() => deleteGoal(goal.id)}
              className="text-muted-foreground hover:text-destructive transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Add New Goal */}
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Add a new goal..."
          value={newGoalTitle}
          onChange={(e) => setNewGoalTitle(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && addGoal()}
          className="flex-1 px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
        />
        <Button onClick={addGoal} className="bg-accent text-white hover:bg-accent/90">
          <Plus className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
