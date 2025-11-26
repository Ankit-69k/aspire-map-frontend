"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  BookOpen, 
  Play, 
  Lock,
  ArrowRight,
  Trophy
} from "lucide-react";
import { cn } from "@/lib/utils";

interface RoadmapStep {
  step: string;
  description: string;
  completed: boolean;
  skill: string;
  duration?: string;
  progress?: number;
}

interface RoadmapTimelineProps {
  steps: RoadmapStep[];
  careerTitle: string | null;
  onStepComplete?: (stepIndex: number) => void;
}

export function RoadmapTimeline({ steps, careerTitle, onStepComplete }: RoadmapTimelineProps) {
  const completedCount = steps.filter((s) => s.completed).length;
  const totalSteps = steps.length;
  const overallProgress = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;

  const getStepStatus = (step: RoadmapStep, index: number) => {
    if (step.completed) return "completed";
    if (index === completedCount) return "in-progress";
    if (index < completedCount) return "completed";
    return "upcoming";
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="h-6 w-6 text-green-500" />;
      case "in-progress":
        return <Play className="h-6 w-6 text-blue-500 animate-pulse" />;
      case "upcoming":
        return <Circle className="h-6 w-6 text-muted-foreground" />;
      default:
        return <Lock className="h-6 w-6 text-muted-foreground opacity-50" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20";
      case "in-progress":
        return "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20";
      case "upcoming":
        return "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20";
      default:
        return "bg-muted text-muted-foreground border-muted";
    }
  };

  return (
    <div className="space-y-8 p-6 max-w-5xl mx-auto">
      {/* Header Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              {careerTitle || "Your Career Roadmap"}
            </h1>
            <p className="text-muted-foreground">
              Your personalized learning journey to success
            </p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2">
              <Trophy className="h-8 w-8 text-yellow-500" />
              <div>
                <div className="text-3xl font-bold text-primary">{overallProgress}%</div>
                <div className="text-sm text-muted-foreground">Complete</div>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Overview Card */}
        <Card className="border-2 bg-gradient-to-br from-primary/5 to-blue-500/5">
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="font-medium">Overall Progress</span>
                <span className="text-muted-foreground">
                  {completedCount} of {totalSteps} steps completed
                </span>
              </div>
              <Progress value={overallProgress} className="h-3" />
              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="text-center space-y-1">
                  <div className="text-2xl font-bold text-green-500">{completedCount}</div>
                  <div className="text-xs text-muted-foreground">Completed</div>
                </div>
                <div className="text-center space-y-1">
                  <div className="text-2xl font-bold text-blue-500">
                    {completedCount < totalSteps ? 1 : 0}
                  </div>
                  <div className="text-xs text-muted-foreground">In Progress</div>
                </div>
                <div className="text-center space-y-1">
                  <div className="text-2xl font-bold text-yellow-500">
                    {totalSteps - completedCount - (completedCount < totalSteps ? 1 : 0)}
                  </div>
                  <div className="text-xs text-muted-foreground">Upcoming</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Timeline */}
      <div className="relative space-y-6">
        {/* Vertical Line */}
        <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-gradient-to-b from-primary via-blue-500 to-muted" />

        {steps.map((step, index) => {
          const status = getStepStatus(step, index);
          const isLast = index === steps.length - 1;

          return (
            <div key={index} className="relative pl-16 group">
              {/* Timeline Node */}
              <div className="absolute left-3 top-6 z-10 bg-background p-1 rounded-full border-2 border-background">
                {getStatusIcon(status)}
              </div>

              {/* Content Card */}
              <Card
                className={cn(
                  "transition-all duration-300 hover:shadow-lg",
                  status === "completed" && "border-green-500/30 bg-green-500/5",
                  status === "in-progress" && "border-blue-500/50 bg-blue-500/5 shadow-md",
                  status === "upcoming" && "border-muted"
                )}
              >
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-xl font-semibold">{step.step}</h3>
                          <Badge className={getStatusColor(status)} variant="outline">
                            {status === "in-progress" ? "Current Step" : status}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground">{step.description}</p>
                      </div>
                    </div>

                    {/* Progress Bar for In-Progress */}
                    {status === "in-progress" && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium">{step.progress || 0}%</span>
                        </div>
                        <Progress value={step.progress || 0} className="h-2" />
                      </div>
                    )}

                    {/* Meta Information */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                      <div className="flex items-center gap-1.5">
                        <BookOpen className="h-4 w-4" />
                        <span className="font-medium text-foreground">{step.skill}</span>
                      </div>
                      {step.duration && (
                        <div className="flex items-center gap-1.5">
                          <Clock className="h-4 w-4" />
                          <span>{step.duration}</span>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-2">
                      {status === "completed" && (
                        <Button variant="outline" size="sm" className="gap-2">
                          <CheckCircle2 className="h-4 w-4" />
                          Completed
                        </Button>
                      )}
                      {status === "in-progress" && (
                        <>
                          <Button size="sm" className="gap-2">
                            Continue Learning
                            <ArrowRight className="h-4 w-4" />
                          </Button>
                          {onStepComplete && (
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="gap-2"
                              onClick={() => onStepComplete(index)}
                            >
                              <CheckCircle2 className="h-4 w-4" />
                              Mark as Complete
                            </Button>
                          )}
                        </>
                      )}
                      {status === "upcoming" && onStepComplete && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => onStepComplete(index)}
                          className="gap-2"
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          Mark as Complete
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {steps.length === 0 && (
        <Card className="border-dashed">
          <CardContent className="p-12 text-center">
            <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Roadmap Yet</h3>
            <p className="text-muted-foreground">
              Complete your profile and select a career to generate your personalized roadmap.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
