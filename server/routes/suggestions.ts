import { RequestHandler } from "express";

interface StudySession {
  subject: string;
  duration: number;
  date: string;
}

interface SubjectStats {
  subject: string;
  totalMinutes: number;
  sessionCount: number;
  avgSessionLength: number;
  score: number;
  consistency: number;
}

interface Suggestion {
  subject: string;
  reason: string;
  recommendation: string;
  priority: "high" | "medium" | "low";
  actionItems: string[];
}

// Simulated study data analysis (mimics Python pandas/numpy operations)
function analyzeStudySessions(sessions: StudySession[]): SubjectStats[] {
  const subjectMap = new Map<string, StudySession[]>();

  // Group sessions by subject (similar to pandas groupby)
  sessions.forEach((session) => {
    if (!subjectMap.has(session.subject)) {
      subjectMap.set(session.subject, []);
    }
    subjectMap.get(session.subject)!.push(session);
  });

  // Calculate statistics for each subject
  const stats: SubjectStats[] = Array.from(subjectMap.entries()).map(
    ([subject, subjectSessions]) => {
      const totalMinutes = subjectSessions.reduce(
        (sum, s) => sum + s.duration,
        0
      );
      const avgSessionLength = totalMinutes / subjectSessions.length;

      // Consistency score: higher if sessions are spread across days
      const uniqueDates = new Set(subjectSessions.map((s) => s.date));
      const consistency =
        (uniqueDates.size / subjectSessions.length) *
        (totalMinutes / 300); // Normalized score

      // Performance score based on study time (in real app, would use test scores)
      const score = Math.min(100, 50 + (totalMinutes / 60) * 10 + consistency * 20);

      return {
        subject,
        totalMinutes,
        sessionCount: subjectSessions.length,
        avgSessionLength,
        score: Math.round(score),
        consistency: Math.round(consistency * 100),
      };
    }
  );

  return stats.sort((a, b) => a.score - b.score); // Sort by lowest score first
}

// Generate intelligent suggestions based on analysis
function generateSuggestions(stats: SubjectStats[]): Suggestion[] {
  const suggestions: Suggestion[] = [];
  const allSubjects = [
    "Maths",
    "Science",
    "English",
    "History",
    "Geography",
  ];

  // Check each subject
  stats.forEach((stat) => {
    // Low score suggestion
    if (stat.score < 70) {
      suggestions.push({
        subject: stat.subject,
        reason: `Score below target (${stat.score}/100)`,
        recommendation: `Focus on weak areas. Break topics into smaller chunks. Practice ${Math.max(45, 90 - stat.score)} minutes daily with active recall.`,
        priority: "high",
        actionItems: [
          `Identify specific challenging topics in ${stat.subject}`,
          "Create targeted practice problems",
          "Use spaced repetition technique",
          "Test yourself weekly",
        ],
      });
    }

    // Low consistency suggestion
    if (stat.consistency < 60 && stat.sessionCount > 0) {
      suggestions.push({
        subject: stat.subject,
        reason: "Inconsistent study pattern",
        recommendation: `Study ${stat.subject} at least 4 days per week. Keep sessions consistent at ${Math.round(stat.avgSessionLength)} minutes for better retention.`,
        priority: "high",
        actionItems: [
          `Schedule regular ${stat.subject} sessions`,
          "Set up daily reminders",
          "Track streak consistency",
        ],
      });
    }

    // Low study time suggestion
    if (stat.totalMinutes < 120) {
      suggestions.push({
        subject: stat.subject,
        reason: "Limited study hours this week",
        recommendation: `Increase ${stat.subject} study time to at least 180 minutes per week. Add 3 focused 30-minute sessions to your weekly routine.`,
        priority: "medium",
        actionItems: [
          "Schedule 3 dedicated study blocks",
          "Use the Pomodoro technique",
          "Focus on high-impact topics first",
        ],
      });
    }
  });

  // Suggest neglected subjects
  const studiedSubjects = new Set(stats.map((s) => s.subject));
  allSubjects.forEach((subject) => {
    if (!studiedSubjects.has(subject)) {
      suggestions.push({
        subject,
        reason: "No recent study activity",
        recommendation: `${subject} hasn't been studied recently. Schedule an initial 30-minute session to review key concepts and build momentum.`,
        priority: "medium",
        actionItems: [
          `Start with fundamentals review in ${subject}`,
          "Complete 1 practice problem set",
          "Create study schedule for next week",
        ],
      });
    }
  });

  // Sort by priority: high first, then by impact
  return suggestions.sort((a, b) => {
    const priorityMap = { high: 0, medium: 1, low: 2 };
    return priorityMap[a.priority] - priorityMap[b.priority];
  });
}

export const handleSuggestions: RequestHandler = (req, res) => {
  try {
    // In a real app, this would fetch from database
    // For now, use sample data from localStorage or request body
    const sessions: StudySession[] = req.body.sessions || [
      {
        subject: "Maths",
        duration: 120,
        date: "2024-01-15",
      },
      {
        subject: "Maths",
        duration: 90,
        date: "2024-01-17",
      },
      {
        subject: "Science",
        duration: 150,
        date: "2024-01-14",
      },
      {
        subject: "Science",
        duration: 120,
        date: "2024-01-16",
      },
      {
        subject: "English",
        duration: 60,
        date: "2024-01-15",
      },
      {
        subject: "History",
        duration: 45,
        date: "2024-01-17",
      },
    ];

    // Analyze study patterns
    const stats = analyzeStudySessions(sessions);

    // Generate suggestions
    const suggestions = generateSuggestions(stats);

    res.json({
      success: true,
      stats,
      suggestions,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};
