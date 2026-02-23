import { Link } from "react-router-dom";
import { Clock, BarChart3 } from "lucide-react";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header Navigation */}
      <header className="sticky top-0 z-50 border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <Clock className="w-6 h-6 text-accent" />
              <span className="text-xl font-bold text-primary">StudyFlow</span>
            </Link>

            <nav className="flex items-center gap-8">
              <Link
                to="/"
                className="text-sm font-medium text-foreground hover:text-accent transition-colors"
              >
                Dashboard
              </Link>
              <Link
                to="/reports"
                className="text-sm font-medium text-foreground hover:text-accent transition-colors"
              >
                Reports
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
