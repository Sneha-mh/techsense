import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw } from "lucide-react";

interface Subject {
  id: string;
  name: string;
  color: string;
}

const SUBJECTS: Subject[] = [
  { id: "maths", name: "Maths", color: "bg-blue-100 text-blue-700" },
  { id: "science", name: "Science", color: "bg-green-100 text-green-700" },
  { id: "english", name: "English", color: "bg-purple-100 text-purple-700" },
  { id: "history", name: "History", color: "bg-orange-100 text-orange-700" },
  { id: "geography", name: "Geography", color: "bg-cyan-100 text-cyan-700" },
];

export default function StudyTimer() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<string>("python");

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning) {
      interval = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const handleReset = () => {
    setTime(0);
    setIsRunning(false);
  };

  const handleSave = () => {
    // Save to localStorage or API
    const savedSessions = JSON.parse(
      localStorage.getItem("studySessions") || "[]"
    );
    savedSessions.push({
      subject: selectedSubject,
      duration: time,
      date: new Date().toISOString(),
    });
    localStorage.setItem("studySessions", JSON.stringify(savedSessions));

    handleReset();
    alert("Session saved successfully!");
  };

  return (
    <div className="space-y-6">
      {/* Timer Display */}
      <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-8 text-white text-center">
        <h2 className="text-lg font-semibold mb-2 opacity-90">Study Timer</h2>
        <div className="text-7xl font-bold font-mono tracking-tight mb-4">
          {formatTime(time)}
        </div>

        {/* Subject Selection */}
        <div className="flex flex-wrap gap-2 justify-center mb-6">
          {SUBJECTS.map((subject) => (
            <button
              key={subject.id}
              onClick={() => setSelectedSubject(subject.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedSubject === subject.id
                  ? "bg-white text-primary ring-2 ring-offset-2 ring-offset-primary ring-white"
                  : "bg-white/20 hover:bg-white/30"
              }`}
            >
              {subject.name}
            </button>
          ))}
        </div>

        {/* Controls */}
        <div className="flex gap-3 justify-center">
          <Button
            onClick={() => setIsRunning(!isRunning)}
            className="bg-white text-primary hover:bg-white/90"
            size="lg"
          >
            {isRunning ? (
              <>
                <Pause className="w-5 h-5 mr-2" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-5 h-5 mr-2" />
                Start
              </>
            )}
          </Button>
          <Button
            onClick={handleReset}
            variant="outline"
            className="border-white text-white hover:bg-white/10"
            size="lg"
          >
            <RotateCcw className="w-5 h-5" />
          </Button>
          {time > 0 && (
            <Button
              onClick={handleSave}
              className="bg-accent text-white hover:bg-accent/90"
              size="lg"
            >
              Save Session
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
