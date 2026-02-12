import { Play, FileText, Eye, HelpCircle, Calendar, X, CheckCircle2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ModuleStep } from "@/types/module";

interface StepPreviewModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  step: ModuleStep | null;
  stepIndex: number;
}

const StepPreviewModal = ({ open, onOpenChange, step, stepIndex }: StepPreviewModalProps) => {
  if (!step) return null;

  const questions = step.content.questions;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 pr-8">
            <div className="flex items-center justify-center h-8 w-8 rounded-full bg-primary/10 text-primary text-sm font-semibold shrink-0">
              {stepIndex + 1}
            </div>
            <span className="truncate">{step.content.title}</span>
            <Badge variant="outline" className="gap-1 text-xs shrink-0 ml-auto">
              {step.type === "video" ? (
                <><Play className="h-3 w-3" /> Video</>
              ) : (
                <><FileText className="h-3 w-3" /> PDF</>
              )}
            </Badge>
          </DialogTitle>
        </DialogHeader>

        {/* Media Preview Placeholder */}
        <div className="rounded-lg border bg-muted/30 aspect-video flex flex-col items-center justify-center gap-3">
          {step.type === "video" ? (
            <>
              <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center">
                <Play className="h-7 w-7 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">Video preview</p>
            </>
          ) : (
            <>
              <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center">
                <FileText className="h-7 w-7 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">PDF preview</p>
            </>
          )}
        </div>

        {/* Description */}
        <div>
          <h4 className="text-sm font-medium mb-1">Description</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {step.content.description || "No description provided."}
          </p>
        </div>

        {/* Metadata */}
        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
          {!step.isAvailable && (
            <Badge variant="secondary" className="text-xs">Unavailable</Badge>
          )}
          {step.content.createdAt && (
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              Created {new Date(step.content.createdAt).toLocaleDateString()}
            </span>
          )}
        </div>

        {/* Questions */}
        {questions && questions.length > 0 && (
          <>
            <Separator />
            <div>
              <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-muted-foreground" />
                Questions ({questions.length})
              </h4>
              <div className="space-y-4">
                {questions.map((q, qi) => (
                  <div key={q.id} className="rounded-lg border p-4">
                    <p className="text-sm font-medium mb-2">
                      {qi + 1}. {q.question}
                    </p>
                    <div className="space-y-1.5">
                      {q.choices.map((choice) => {
                        const isCorrect = choice.id === q.correctAnswer;
                        return (
                          <div
                            key={choice.id}
                            className={cn(
                              "flex items-center gap-2 text-sm rounded-md px-2 py-1.5",
                              isCorrect
                                ? "bg-success/10 text-success font-medium"
                                : "text-muted-foreground"
                            )}
                          >
                            {isCorrect ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0" />
                            ) : (
                              <div className="h-4 w-4 rounded-full border shrink-0" />
                            )}
                            <span>{choice.text}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default StepPreviewModal;
