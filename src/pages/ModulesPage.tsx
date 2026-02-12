import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MoreHorizontal, Edit, Archive, Users, Play, FileText, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { FilterSelect } from "@/components/shared";
import { AssignUsersModal } from "@/components/modules";
import { toast } from "@/hooks/use-toast";
import { useModules } from "@/context/ModulesContext";
import { Module } from "@/types/module";

const categories = [
  { value: "fire-safety", label: "Fire Safety" },
  { value: "osha", label: "OSHA" },
  { value: "safety-equipment", label: "Safety Equipment" },
  { value: "electrical", label: "Electrical" },
  { value: "fall-protection", label: "Fall Protection" },
];

/** Derive a summary of content types in the module's steps */
const getStepTypesSummary = (module: Module) => {
  const hasVideo = module.steps.some((s) => s.type === "video");
  const hasPdf = module.steps.some((s) => s.type === "pdf");
  if (hasVideo && hasPdf) return "mixed";
  if (hasVideo) return "video";
  if (hasPdf) return "pdf";
  return "empty";
};

/** Get an emoji thumbnail from the first step's title or fallback */
const getModuleThumbnail = (module: Module): string => {
  const thumbnails: Record<number, string> = {
    1: "🔥", 2: "⚠️", 3: "🦺", 4: "⚡", 5: "🪜", 6: "🧪",
  };
  return thumbnails[module.id] || "📋";
};

const ModulesPage = () => {
  const navigate = useNavigate();
  const { modules } = useModules();
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [enabledFilter, setEnabledFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [selectedModule, setSelectedModule] = useState<{ id: string; title: string } | null>(null);

  const itemsPerPage = 6;

  const openAssignModal = (moduleId: number, moduleTitle: string) => {
    setSelectedModule({ id: String(moduleId), title: moduleTitle });
    setAssignModalOpen(true);
  };

  const filteredModules = modules.filter((m) => {
    if (searchQuery && !m.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (enabledFilter === "published" && !m.isPublished) return false;
    if (enabledFilter === "draft" && m.isPublished) return false;
    return true;
  });

  const totalPages = Math.ceil(filteredModules.length / itemsPerPage);
  const paginatedModules = filteredModules.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleEnabledFilterChange = (value: string) => {
    setEnabledFilter(value);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Training Modules</h1>
          <p className="text-muted-foreground">Manage training content and assignments</p>
        </div>
        <Button onClick={() => navigate("/modules/new")}>
          <Plus className="h-4 w-4 mr-2" /> Create Module
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search modules..." value={searchQuery} onChange={(e) => handleSearchChange(e.target.value)} className="pl-10" />
        </div>
        <FilterSelect value={categoryFilter} onChange={setCategoryFilter} options={categories} placeholder="Category" className="w-40" />
        <FilterSelect 
          value={enabledFilter} 
          onChange={handleEnabledFilterChange} 
          options={[
            { value: "published", label: "Published" }, 
            { value: "draft", label: "Draft" }
          ]} 
          placeholder="Status" 
          className="w-36" 
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {paginatedModules.map((module) => {
          const typeSummary = getStepTypesSummary(module);
          const thumbnail = getModuleThumbnail(module);

          return (
            <Card 
              key={module.id} 
              className="overflow-hidden cursor-pointer transition-all hover:shadow-md"
              onClick={() => navigate(`/modules/${module.id}`)}
            >
              <div className="h-32 bg-muted flex items-center justify-center text-5xl">{thumbnail}</div>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold truncate">{module.title}</h3>
                    <p className="text-sm text-muted-foreground">{module.steps.length} step{module.steps.length !== 1 ? "s" : ""}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {typeSummary === "video" && (
                      <Badge variant="outline" className="gap-1 text-xs">
                        <Play className="h-3 w-3" /> Video
                      </Badge>
                    )}
                    {typeSummary === "pdf" && (
                      <Badge variant="outline" className="gap-1 text-xs">
                        <FileText className="h-3 w-3" /> PDF
                      </Badge>
                    )}
                    {typeSummary === "mixed" && (
                      <Badge variant="outline" className="gap-1 text-xs">
                        <Play className="h-3 w-3" /> Mixed
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0 flex justify-end">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem 
                      onClick={(e) => {
                        e.stopPropagation();
                        openAssignModal(module.id, module.title);
                      }}
                    >
                      <Users className="h-4 w-4 mr-2" />Assign Users
                    </DropdownMenuItem>
                    <DropdownMenuItem><Edit className="h-4 w-4 mr-2" />Edit</DropdownMenuItem>
                    <DropdownMenuItem><Archive className="h-4 w-4 mr-2" />Archive</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t pt-4">
          <p className="text-sm text-muted-foreground">
            Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredModules.length)} of {filteredModules.length} modules
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1}>
              <ChevronLeft className="h-4 w-4 mr-1" /> Previous
            </Button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button key={page} variant={currentPage === page ? "default" : "outline"} size="sm" className="w-8 h-8 p-0" onClick={() => setCurrentPage(page)}>
                  {page}
                </Button>
              ))}
            </div>
            <Button variant="outline" size="sm" onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>
              Next <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      )}

      {selectedModule && (
        <AssignUsersModal
          open={assignModalOpen}
          onOpenChange={setAssignModalOpen}
          moduleId={selectedModule.id}
          moduleTitle={selectedModule.title}
        />
      )}
    </div>
  );
};

export default ModulesPage;
