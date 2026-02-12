import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Plus, GripVertical, X, Play, FileText, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";
import { useModules } from "@/context/ModulesContext";
import { mockContent } from "@/data/mockContent";
import { ModuleStep } from "@/types/module";
import { ContentItem } from "@/types/content";

const ModuleFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { modules, addModule, updateModule } = useModules();
  const isEditing = !!id;

  const existingModule = isEditing ? modules.find((m) => String(m.id) === id) : null;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [steps, setSteps] = useState<ModuleStep[]>([]);
  const [contentPickerOpen, setContentPickerOpen] = useState(false);
  const [contentSearch, setContentSearch] = useState("");
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  useEffect(() => {
    if (existingModule) {
      setTitle(existingModule.title);
      setDescription(existingModule.description || "");
      setSteps(existingModule.steps);
    }
  }, [existingModule]);

  if (isEditing && !existingModule) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <h2 className="text-xl font-semibold mb-2">Module not found</h2>
        <Button onClick={() => navigate("/modules")}>
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Modules
        </Button>
      </div>
    );
  }

  if (isEditing && existingModule?.isPreset) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <h2 className="text-xl font-semibold mb-2">Preset modules cannot be edited</h2>
        <Button onClick={() => navigate(`/modules/${id}`)}>
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Module
        </Button>
      </div>
    );
  }

  const addContentAsStep = (content: ContentItem) => {
    const { type, ...rest } = content;
    const newStep: ModuleStep = {
      type: type as "video" | "pdf",
      order: steps.length + 1,
      isAvailable: true,
      content: rest as any,
    };
    setSteps((prev) => [...prev, newStep]);
    setContentPickerOpen(false);
    setContentSearch("");
  };

  const removeStep = (index: number) => {
    setSteps((prev) => prev.filter((_, i) => i !== index).map((s, i) => ({ ...s, order: i + 1 })));
  };

  const handleDragStart = (index: number) => {
    setDragIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    setDragOverIndex(index);
  };

  const handleDrop = (index: number) => {
    if (dragIndex === null || dragIndex === index) {
      setDragIndex(null);
      setDragOverIndex(null);
      return;
    }
    const newSteps = [...steps];
    const [moved] = newSteps.splice(dragIndex, 1);
    newSteps.splice(index, 0, moved);
    setSteps(newSteps.map((s, i) => ({ ...s, order: i + 1 })));
    setDragIndex(null);
    setDragOverIndex(null);
  };

  const handleSave = () => {
    if (!title.trim()) {
      toast({ title: "Title is required", variant: "destructive" });
      return;
    }
    if (steps.length === 0) {
      toast({ title: "Add at least one step", variant: "destructive" });
      return;
    }

    if (isEditing && existingModule) {
      updateModule(existingModule.id, {
        title: title.trim(),
        description: description.trim() || null,
        steps,
      });
      toast({ title: "Module updated" });
      navigate(`/modules/${existingModule.id}`);
    } else {
      const newModule = addModule({
        title: title.trim(),
        description: description.trim() || null,
        isPublished: false,
        isGlobal: false,
        steps,
      });
      toast({ title: "Module created" });
      navigate(`/modules/${newModule.id}`);
    }
  };

  const selectedContentIds = steps.map((s) => s.content.id);
  const availableContent = mockContent.filter(
    (c) =>
      !selectedContentIds.includes(c.id) &&
      (!contentSearch || c.title.toLowerCase().includes(contentSearch.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(isEditing ? `/modules/${id}` : "/modules")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{isEditing ? "Edit Module" : "Create Module"}</h1>
          <p className="text-muted-foreground">{isEditing ? "Update your training module" : "Build a new training module"}</p>
        </div>
        <Button onClick={handleSave}>{isEditing ? "Save Changes" : "Create Module"}</Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Details */}
        <Card>
          <CardHeader>
            <CardTitle>Module Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" placeholder="e.g. Fire Safety Basics" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" placeholder="Describe the training module..." value={description} onChange={(e) => setDescription(e.target.value)} rows={4} />
            </div>
          </CardContent>
        </Card>

        {/* Steps */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Steps ({steps.length})</span>
              <Button size="sm" variant="outline" onClick={() => setContentPickerOpen(true)}>
                <Plus className="h-4 w-4 mr-1" /> Add Step
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {steps.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <p className="mb-2">No steps added yet</p>
                <Button variant="outline" size="sm" onClick={() => setContentPickerOpen(true)}>
                  <Plus className="h-4 w-4 mr-1" /> Add from Content Library
                </Button>
              </div>
            ) : (
              <div className="space-y-2">
                {steps.map((step, i) => (
                  <div
                    key={`${step.content.id}-${i}`}
                    draggable
                    onDragStart={() => handleDragStart(i)}
                    onDragOver={(e) => handleDragOver(e, i)}
                    onDrop={() => handleDrop(i)}
                    onDragEnd={() => { setDragIndex(null); setDragOverIndex(null); }}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-lg border bg-card transition-all",
                      dragOverIndex === i && "border-primary bg-primary/5",
                      dragIndex === i && "opacity-50"
                    )}
                  >
                    <GripVertical className="h-4 w-4 text-muted-foreground cursor-grab shrink-0" />
                    <div className="flex items-center justify-center h-7 w-7 rounded-full bg-primary/10 text-primary text-xs font-semibold shrink-0">
                      {i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{step.content.title}</p>
                    </div>
                    <Badge variant="outline" className="gap-1 text-xs shrink-0">
                      {step.type === "video" ? <><Play className="h-3 w-3" /> Video</> : <><FileText className="h-3 w-3" /> PDF</>}
                    </Badge>
                    <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0" onClick={() => removeStep(i)}>
                      <X className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Content Picker Dialog */}
      <Dialog open={contentPickerOpen} onOpenChange={setContentPickerOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Add Content Step</DialogTitle>
          </DialogHeader>
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search content..." value={contentSearch} onChange={(e) => setContentSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="max-h-80 overflow-y-auto space-y-2">
            {availableContent.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">No content available</p>
            ) : (
              availableContent.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 p-3 rounded-lg border cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={() => addContentAsStep(item)}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.title}</p>
                    <p className="text-xs text-muted-foreground truncate">{item.description || "No description"}</p>
                  </div>
                  <Badge variant="outline" className="gap-1 text-xs shrink-0">
                    {item.type === "video" ? <><Play className="h-3 w-3" /> Video</> : <><FileText className="h-3 w-3" /> PDF</>}
                  </Badge>
                </div>
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ModuleFormPage;
