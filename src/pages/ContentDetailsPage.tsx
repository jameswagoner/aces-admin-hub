import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Play, FileText, HelpCircle, CheckCircle2, XCircle, UserPlus, Users, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { mockContent } from "@/data/mockContent";
import { Question } from "@/types/content";
import { AssignUsersToContentModal } from "@/components/content/AssignUsersToContentModal";

// Mock assigned users for content
const mockAssignedUsers = [
  { id: "usr_001", name: "John Smith", department: "Operations", status: "completed", completedDate: "2025-01-10", score: 95 },
  { id: "usr_002", name: "Sarah Johnson", department: "Engineering", status: "completed", completedDate: "2025-01-08", score: 88 },
  { id: "usr_003", name: "Mike Wilson", department: "Sales", status: "in_progress", progress: 60 },
  { id: "usr_004", name: "Emily Davis", department: "Marketing", status: "completed", completedDate: "2025-01-05", score: 100 },
  { id: "usr_005", name: "James Brown", department: "HR", status: "not_started" },
];

function QuestionCard({ question, index }: { question: Question; index: number }) {
  return (
    <div className="border rounded-lg p-4 space-y-3">
      <p className="font-medium text-sm">Q{index + 1}: {question.question}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {question.choices.map((choice) => (
          <div
            key={choice.id}
            className={`flex items-center gap-2 rounded-md border px-3 py-2 text-sm ${
              choice.id === question.correctAnswer
                ? "border-success/50 bg-success/10 text-foreground"
                : "border-border"
            }`}
          >
            {choice.id === question.correctAnswer ? (
              <CheckCircle2 className="h-4 w-4 text-success shrink-0" />
            ) : (
              <XCircle className="h-4 w-4 text-muted-foreground shrink-0" />
            )}
            <span>{choice.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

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

const ContentDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const item = mockContent.find((c) => c.id === Number(id));

  if (!item) {
    return (
      <div className="space-y-6">
        <Button variant="ghost" onClick={() => navigate("/content-library")}>
          <ArrowLeft className="h-4 w-4 mr-2" />Back to Content Library
        </Button>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Content not found.</p>
        </div>
      </div>
    );
  }

  const questionCount = item.questions?.length ?? 0;
  const assignedCount = mockAssignedUsers.length;
  const completedCount = mockAssignedUsers.filter((u) => u.status === "completed").length;
  const completionRate = assignedCount > 0 ? Math.round((completedCount / assignedCount) * 100) : 0;

  return (
    <div className="space-y-6">
      <Button variant="ghost" onClick={() => navigate("/content-library")}>
        <ArrowLeft className="h-4 w-4 mr-2" />Back to Content Library
      </Button>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
            {item.type === "video" ? <Play className="h-5 w-5 text-muted-foreground" /> : <FileText className="h-5 w-5 text-muted-foreground" />}
          </div>
          <div>
            <h1 className="text-2xl font-bold">{item.title}</h1>
            <Badge variant="outline" className="gap-1 mt-1">
              {item.type === "video" ? <><Play className="h-3 w-3" />Video</> : <><FileText className="h-3 w-3" />PDF</>}
            </Badge>
          </div>
        </div>
        <Button onClick={() => setAssignModalOpen(true)}>
          <UserPlus className="h-4 w-4 mr-2" />
          Assign Users
        </Button>
      </div>

      <AssignUsersToContentModal
        open={assignModalOpen}
        onOpenChange={setAssignModalOpen}
        contentTitle={item.title}
        contentId={item.id}
      />

      {/* Thumbnail */}
      {item.hasThumbnail && item.thumbnailUrl && (
        <div className="rounded-lg overflow-hidden border bg-muted max-w-2xl">
          <img src={item.thumbnailUrl} alt={item.title} className="w-full h-auto object-cover" />
        </div>
      )}

      {/* Description */}
      {item.description && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Description</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{item.description}</p>
          </CardContent>
        </Card>
      )}

      {/* Assigned Users */}
      <Card>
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

      {/* Questions */}
      {questionCount > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <HelpCircle className="h-5 w-5" />
              Questions ({questionCount})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {item.questions!.map((q, i) => (
              <QuestionCard key={q.id} question={q} index={i} />
            ))}
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="py-8 text-center">
            <p className="text-muted-foreground text-sm">No questions attached to this content.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ContentDetailsPage;
