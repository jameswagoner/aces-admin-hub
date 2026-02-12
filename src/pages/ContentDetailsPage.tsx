import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Play, FileText, Globe, Eye, Download, Trash2, CircleCheck, CircleAlert, Loader2, Clock, HelpCircle, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { mockContent } from "@/data/mockContent";
import { toast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { ContentItem, Question } from "@/types/content";

function getTranscodingBadge(status: string | null | undefined) {
  switch (status) {
    case "completed":
      return <Badge variant="success" className="gap-1"><CircleCheck className="h-3 w-3" />Ready</Badge>;
    case "processing":
      return <Badge variant="warning" className="gap-1"><Loader2 className="h-3 w-3 animate-spin" />Processing</Badge>;
    case "pending":
      return <Badge variant="secondary" className="gap-1"><Clock className="h-3 w-3" />Pending</Badge>;
    case "failed":
      return <Badge variant="destructive" className="gap-1"><CircleAlert className="h-3 w-3" />Failed</Badge>;
    default:
      return null;
  }
}

function formatDate(dateStr: string | null) {
  if (!dateStr) return "—";
  return format(new Date(dateStr), "MMM d, yyyy 'at' h:mm a");
}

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

  const handlePreview = () => {
    toast({ title: "Opening preview", description: `Loading ${item.title}...` });
  };

  const handleDownload = () => {
    toast({ title: "Download started", description: `Downloading ${item.title}...` });
  };

  const handleDelete = () => {
    toast({ title: "Content deleted", description: `${item.title} has been removed.`, variant: "destructive" });
    navigate("/content-library");
  };

  return (
    <div className="space-y-6">
      <Button variant="ghost" onClick={() => navigate("/content-library")}>
        <ArrowLeft className="h-4 w-4 mr-2" />Back to Content Library
      </Button>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
              {item.type === "video" ? <Play className="h-5 w-5 text-muted-foreground" /> : <FileText className="h-5 w-5 text-muted-foreground" />}
            </div>
            <div>
              <h1 className="text-2xl font-bold">{item.title}</h1>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="outline" className="gap-1">
                  {item.type === "video" ? <><Play className="h-3 w-3" />Video</> : <><FileText className="h-3 w-3" />PDF</>}
                </Badge>
                {item.isPublished ? (
                  <Badge variant="success">Published</Badge>
                ) : (
                  <Badge variant="secondary">Draft</Badge>
                )}
                {item.isGlobal && (
                  <Badge variant="info" className="gap-1"><Globe className="h-3 w-3" />Global</Badge>
                )}
                {item.type === "video" && getTranscodingBadge(item.transcodingStatus)}
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handlePreview}><Eye className="h-4 w-4 mr-2" />Preview</Button>
          <Button variant="outline" onClick={handleDownload}><Download className="h-4 w-4 mr-2" />Download</Button>
          <Button variant="destructive" onClick={handleDelete}><Trash2 className="h-4 w-4 mr-2" />Delete</Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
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

          {/* Video Qualities */}
          {item.type === "video" && item.videoUrls && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Available Qualities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {Object.entries(item.videoUrls).map(([quality, url]) => (
                    <div key={quality} className={`flex items-center justify-between border rounded-md px-3 py-2 text-sm ${url ? "border-success/30 bg-success/5" : "border-border opacity-50"}`}>
                      <span className="font-medium">{quality}</span>
                      {url ? <CircleCheck className="h-4 w-4 text-success" /> : <span className="text-muted-foreground">—</span>}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Questions */}
          {item.questions && item.questions.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <HelpCircle className="h-5 w-5" />
                  Questions ({item.questions.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {item.questions.map((q, i) => (
                  <QuestionCard key={q.id} question={q} index={i} />
                ))}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">ID</span>
                  <span className="font-medium">{item.id}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Storage ID</span>
                  <span className="font-medium font-mono text-xs">{item.storageIdentifier}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type</span>
                  <span className="font-medium capitalize">{item.type}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Published</span>
                  <span className="font-medium">{item.isPublished ? "Yes" : "No"}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Global</span>
                  <span className="font-medium">{item.isGlobal ? "Yes" : "No"}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Questions</span>
                  <span className="font-medium">{item.questions?.length ?? 0}</span>
                </div>
                {item.type === "video" && (
                  <>
                    <Separator />
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Transcoding</span>
                      <span className="font-medium capitalize">{item.transcodingStatus ?? "N/A"}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Qualities</span>
                      <span className="font-medium">{item.availableQualities.length > 0 ? item.availableQualities.join(", ") : "None"}</span>
                    </div>
                  </>
                )}
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Created</span>
                  <span className="font-medium text-xs">{formatDate(item.createdAt)}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Updated</span>
                  <span className="font-medium text-xs">{formatDate(item.updatedAt)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ContentDetailsPage;
