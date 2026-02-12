import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Play, FileText, HelpCircle, CheckCircle2, XCircle, UserPlus, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { mockContent } from "@/data/mockContent";
import { Question } from "@/types/content";
import { AssignUsersToContentModal } from "@/components/content/AssignUsersToContentModal";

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
                ? "border-success/50 bg-success/10 text-success-foreground"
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
