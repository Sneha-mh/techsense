/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

/**
 * Study session for tracking time per subject
 */
export interface StudySession {
  subject: string;
  duration: number;
  date: string;
}

/**
 * Subject statistics from analysis
 */
export interface SubjectStats {
  subject: string;
  totalMinutes: number;
  sessionCount: number;
  avgSessionLength: number;
  score: number;
  consistency: number;
}

/**
 * Improvement suggestion based on analysis
 */
export interface Suggestion {
  subject: string;
  reason: string;
  recommendation: string;
  priority: "high" | "medium" | "low";
  actionItems: string[];
}

/**
 * Response from suggestions API endpoint
 */
export interface SuggestionsResponse {
  success: boolean;
  stats: SubjectStats[];
  suggestions: Suggestion[];
  timestamp: string;
  error?: string;
}
