import { useNavigate } from "react-router-dom";
import { Play, FileText, Globe, Eye, MoreHorizontal, Download, Trash2, CircleCheck, CircleAlert, Loader2, Clock, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ContentItem } from "@/types/content";
import { toast } from "@/hooks/use-toast";

interface ContentCardProps {
  item: ContentItem;
}

function getTranscodingBadge(status: string | null | undefined) {
  switch (status) {
    case "completed":
      return <Badge variant="success" className="gap-1 text-xs"><CircleCheck className="h-3 w-3" />Ready</Badge>;
    case "processing":
      return <Badge variant="warning" className="gap-1 text-xs"><Loader2 className="h-3 w-3 animate-spin" />Processing</Badge>;
    case "pending":
      return <Badge variant="secondary" className="gap-1 text-xs"><Clock className="h-3 w-3" />Pending</Badge>;
    case "failed":
      return <Badge variant="destructive" className="gap-1 text-xs"><CircleAlert className="h-3 w-3" />Failed</Badge>;
    default:
      return null;
  }
}

export function ContentCard({ item }: ContentCardProps) {
  const navigate = useNavigate();

  const handlePreview = (e: React.MouseEvent) => {
    e.stopPropagation();
    toast({ title: "Opening preview", description: `Loading ${item.title}...` });
  };

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    toast({ title: "Download started", description: `Downloading ${item.title}...` });
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    toast({ title: "Content deleted", description: `${item.title} has been removed.`, variant: "destructive" });
  };

  const questionCount = item.questions?.length ?? 0;

  return (
    <Card
      className="overflow-hidden group cursor-pointer"
      onClick={() => navigate(`/content-library/${item.id}`)}
    >
      <div className="h-28 bg-muted flex items-center justify-center text-4xl relative">
        {item.type === "video" ? (
          <Play className="h-10 w-10 text-muted-foreground" />
        ) : (
          <FileText className="h-10 w-10 text-muted-foreground" />
        )}
        <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <Button size="sm" variant="secondary" onClick={handlePreview}>
            <Eye className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="secondary" onClick={handleDownload}>
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <CardContent className="p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-sm truncate" title={item.title}>{item.title}</h3>
            <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
              <Badge variant="outline" className="gap-1 text-xs">
                {item.type === "video" ? (
                  <><Play className="h-3 w-3" /> Video</>
                ) : (
                  <><FileText className="h-3 w-3" /> PDF</>
                )}
              </Badge>
              {item.type === "video" && getTranscodingBadge(item.transcodingStatus)}
              {!item.isPublished && (
                <Badge variant="secondary" className="text-xs">Draft</Badge>
              )}
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={(e) => e.stopPropagation()}>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={handlePreview}>
                <Eye className="h-4 w-4 mr-2" />Preview
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleDownload}>
                <Download className="h-4 w-4 mr-2" />Download
              </DropdownMenuItem>
              <DropdownMenuItem className="text-destructive" onClick={handleDelete}>
                <Trash2 className="h-4 w-4 mr-2" />Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <div className="mt-2 text-xs text-muted-foreground space-y-0.5">
          <div className="flex items-center gap-3">
            {item.isGlobal && (
              <span className="flex items-center gap-1"><Globe className="h-3 w-3" />Global</span>
            )}
            {questionCount > 0 && (
              <span className="flex items-center gap-1"><HelpCircle className="h-3 w-3" />{questionCount} question{questionCount !== 1 ? "s" : ""}</span>
            )}
          </div>
          {item.type === "video" && item.availableQualities.length > 0 && (
            <p>Qualities: {item.availableQualities.join(", ")}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
