import { useState, useEffect } from "react";
import { AlertCircle, TrendingUp, Lightbulb, CheckCircle2 } from "lucide-react";
import { SuggestionsResponse } from "@shared/api";

export default function ImprovementSuggestions() {
  const [suggestions, setSuggestions] = useState<SuggestionsResponse | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        // Get stored study sessions from localStorage
        const studySessions = JSON.parse(
          localStorage.getItem("studySessions") || "[]"
        );

        const response = await fetch("/api/suggestions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ sessions: studySessions }),
        });

        if (!response.ok) {
          throw new Error("Failed to fetch suggestions");
        }

        const data: SuggestionsResponse = await response.json();
        setSuggestions(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    };

    fetchSuggestions();
  }, []);

  if (loading) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-muted rounded w-1/3"></div>
          <div className="h-24 bg-muted rounded"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center gap-3 text-destructive">
          <AlertCircle className="w-5 h-5" />
          <p>Unable to load suggestions</p>
        </div>
      </div>
    );
  }

  if (!suggestions || suggestions.suggestions.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center gap-3 text-accent">
          <CheckCircle2 className="w-5 h-5" />
          <p className="font-medium">Great job! Keep up your current study pace.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-primary">
          Personalized Study Recommendations
        </h3>
        <p className="text-sm text-muted-foreground">
          Based on your study patterns and performance
        </p>
      </div>

      {suggestions.suggestions.map((suggestion, index) => (
        <div
          key={index}
          className={`p-4 rounded-lg border-l-4 ${
            suggestion.priority === "high"
              ? "border-l-red-500 bg-red-50"
              : suggestion.priority === "medium"
                ? "border-l-yellow-500 bg-yellow-50"
                : "border-l-blue-500 bg-blue-50"
          }`}
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-start gap-3">
              <Lightbulb
                className={`w-5 h-5 mt-1 flex-shrink-0 ${
                  suggestion.priority === "high"
                    ? "text-red-600"
                    : suggestion.priority === "medium"
                      ? "text-yellow-600"
                      : "text-blue-600"
                }`}
              />
              <div>
                <h4 className="font-semibold text-foreground">
                  {suggestion.subject}
                </h4>
                <p className="text-sm text-muted-foreground mt-1">
                  {suggestion.reason}
                </p>
              </div>
            </div>
            <span
              className={`text-xs font-medium px-3 py-1 rounded-full flex-shrink-0 ${
                suggestion.priority === "high"
                  ? "bg-red-200 text-red-700"
                  : suggestion.priority === "medium"
                    ? "bg-yellow-200 text-yellow-700"
                    : "bg-blue-200 text-blue-700"
              }`}
            >
              {suggestion.priority === "high"
                ? "High Priority"
                : suggestion.priority === "medium"
                  ? "Medium Priority"
                  : "Low Priority"}
            </span>
          </div>

          <div className="bg-white/60 rounded p-3 mb-3">
            <p className="text-sm font-medium text-foreground mb-2">
              Recommendation:
            </p>
            <p className="text-sm text-foreground">{suggestion.recommendation}</p>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Action Items:
            </p>
            <ul className="space-y-1">
              {suggestion.actionItems.map((item, idx) => (
                <li
                  key={idx}
                  className="text-sm text-foreground flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
