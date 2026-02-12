import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Play, FileText, Users, Calendar, Award, Plus, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { AssignUsersModal } from "@/components/modules";
import { toast } from "@/hooks/use-toast";
import { mockModules } from "@/data/mockModules";
import { ModuleStep } from "@/types/module";

// Mock assigned users for this module
const mockAssignedUsers = [
  { id: "usr_001", name: "John Smith", department: "Operations", status: "completed", completedDate: "2025-01-10", score: 95 },
  { id: "usr_002", name: "Sarah Johnson", department: "Engineering", status: "completed", completedDate: "2025-01-08", score: 88 },
  { id: "usr_003", name: "Mike Wilson", department: "Sales", status: "in_progress", progress: 60 },
  { id: "usr_004", name: "Emily Davis", department: "Marketing", status: "completed", completedDate: "2025-01-05", score: 100 },
  { id: "usr_005", name: "James Brown", department: "HR", status: "not_started" },
  { id: "usr_006", name: "Lisa Anderson", department: "Finance", status: "in_progress", progress: 25 },
];

const StepCard = ({ step, index }: { step: ModuleStep; index: number }) => (
  <div className={cn(
    "flex items-center gap-3 p-3 rounded-lg border",
    step.isAvailable ? "bg-card" : "bg-muted/50 opacity-60"
  )}>
    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 text-primary text-sm font-medium">
      {index + 1}
    </div>
    <div className="flex-1 min-w-0">
      <p className="font-medium text-sm truncate">{step.content.title}</p>
      <p className="text-xs text-muted-foreground truncate">{step.content.description}</p>
    </div>
    <div className="flex items-center gap-2">
      {!step.isAvailable && (
        <Badge variant="secondary" className="text-xs">Unavailable</Badge>
      )}
      <Badge variant="outline" className="gap-1 text-xs">
        {step.type === "video" ? (
          <><Play className="h-3 w-3" /> Video</>
        ) : (
          <><FileText className="h-3 w-3" /> PDF</>
        )}
      </Badge>
    </div>
  </div>
);

const getStatusBadge = (status: string) => {
  const variants: Record<string, string> = {
    completed: "bg-success/10 text-success border-success/20",
    in_progress: "bg-primary/10 text-primary border-primary/20",
    not_started: "bg-muted text-muted-foreground border-muted",
  };
  const labels: Record<string, string> = {
    completed: "Completed",
    in_progress: "In Progress",
    not_started: "Not Started",
  };
  return (
    <Badge variant="outline" className={cn(variants[status])}>
      {labels[status]}
    </Badge>
  );
};

const ModuleDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [assignModalOpen, setAssignModalOpen] = useState(false);

  const module = mockModules.find((m) => String(m.id) === id);
  const [isEnabled, setIsEnabled] = useState(module?.isPublished ?? false);

  if (!module) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <h2 className="text-xl font-semibold mb-2">Module not found</h2>
        <p className="text-muted-foreground mb-4">The module you're looking for doesn't exist.</p>
        <Button onClick={() => navigate("/modules")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Modules
        </Button>
      </div>
    );
  }

  const handleToggleEnabled = () => {
    const newState = !isEnabled;
    setIsEnabled(newState);
    toast({
      title: newState ? "Module enabled" : "Module disabled",
      description: newState
        ? `${module.title} can now be assigned to users.`
        : `${module.title} is now disabled and cannot be assigned.`,
    });
  };

  const assignedCount = mockAssignedUsers.length;
  const completedCount = mockAssignedUsers.filter((u) => u.status === "completed").length;
  const completionRate = assignedCount > 0 ? Math.round((completedCount / assignedCount) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/modules")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">Module Details</h1>
          <p className="text-muted-foreground">View and manage training module</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              {isEnabled ? "Enabled" : "Disabled"}
            </span>
            <Switch checked={isEnabled} onCheckedChange={handleToggleEnabled} />
          </div>
          <Button onClick={() => setAssignModalOpen(true)} disabled={!isEnabled}>
            <Plus className="h-4 w-4 mr-2" />
            Assign Users
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Module Info + Steps */}
        <Card className="md:col-span-1">
          <CardContent className="pt-6">
            <div className="text-center">
              <h2 className="text-xl font-semibold">{module.title}</h2>
              <div className="flex items-center justify-center gap-2 mt-3">
                <Badge variant={isEnabled ? "default" : "secondary"}>
                  {isEnabled ? "Published" : "Draft"}
                </Badge>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span>{assignedCount} users assigned</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Award className="h-4 w-4 text-muted-foreground" />
                <span>{completedCount} completions</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>{module.steps.length} step{module.steps.length !== 1 ? "s" : ""}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>Updated {module.updatedAt ? new Date(module.updatedAt).toLocaleDateString() : "N/A"}</span>
              </div>
            </div>

            <Separator className="my-6" />

            <div>
              <h4 className="text-sm font-medium mb-2">Description</h4>
              <p className="text-sm text-muted-foreground">{module.description || "No description."}</p>
            </div>

            <Separator className="my-6" />

            <div>
              <h4 className="text-sm font-medium mb-3">Steps</h4>
              <div className="space-y-2">
                {module.steps.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No steps configured.</p>
                ) : (
                  module.steps.map((step, i) => (
                    <StepCard key={`${step.order}-${step.content.id}`} step={step} index={i} />
                  ))
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Assigned Users */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Assigned Users
              </span>
              <span className="text-sm font-normal text-muted-foreground">
                {completionRate}% completion rate
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Overall Progress</span>
                <span className="text-sm text-muted-foreground">
                  {completedCount} of {assignedCount} completed
                </span>
              </div>
              <Progress value={completionRate} className="h-3" />
            </div>

            <div className="space-y-3">
              {mockAssignedUsers.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => navigate(`/users/${user.id}`)}
                >
                  <div className="flex-1">
                    <p className="font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.department}</p>
                    {user.status === "completed" && (
                      <p className="text-xs text-muted-foreground">
                        Completed {user.completedDate} • Score: {user.score}%
                      </p>
                    )}
                    {user.status === "in_progress" && (
                      <div className="flex items-center gap-2 mt-1">
                        <Progress value={user.progress} className="h-1.5 w-24" />
                        <span className="text-xs text-muted-foreground">{user.progress}%</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    {user.status === "completed" && (
                      <Award className="h-4 w-4 text-success" />
                    )}
                    {getStatusBadge(user.status)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <AssignUsersModal
        open={assignModalOpen}
        onOpenChange={setAssignModalOpen}
        moduleId={String(module.id)}
        moduleTitle={module.title}
      />
    </div>
  );
};

export default ModuleDetailsPage;
