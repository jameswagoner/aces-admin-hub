import { useState } from "react";
import { Plus, Search, Filter, MoreHorizontal, Edit, Archive, Users, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { FilterSelect } from "@/components/shared";
import { AssignUsersModal } from "@/components/modules";

const modules = [
  { id: "mod_001", title: "Fire Safety Basics", category: "Fire Safety", duration: "45 min", status: "published", thumbnail: "🔥", assignedUsers: 234 },
  { id: "mod_002", title: "OSHA Hazard Communication", category: "OSHA", duration: "60 min", status: "published", thumbnail: "⚠️", assignedUsers: 189 },
  { id: "mod_003", title: "PPE Requirements", category: "Safety Equipment", duration: "30 min", status: "published", thumbnail: "🦺", assignedUsers: 312 },
  { id: "mod_004", title: "Electrical Safety", category: "Electrical", duration: "50 min", status: "draft", thumbnail: "⚡", assignedUsers: 0 },
  { id: "mod_005", title: "Ladder Safety 2026", category: "Fall Protection", duration: "35 min", status: "published", thumbnail: "🪜", assignedUsers: 156 },
  { id: "mod_006", title: "Chemical Handling", category: "Hazmat", duration: "55 min", status: "archived", thumbnail: "🧪", assignedUsers: 98 },
];

const categories = [
  { value: "fire-safety", label: "Fire Safety" },
  { value: "osha", label: "OSHA" },
  { value: "safety-equipment", label: "Safety Equipment" },
  { value: "electrical", label: "Electrical" },
  { value: "fall-protection", label: "Fall Protection" },
];

const ModulesPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [selectedModule, setSelectedModule] = useState<{ id: string; title: string } | null>(null);

  const openAssignModal = (moduleId: string, moduleTitle: string) => {
    setSelectedModule({ id: moduleId, title: moduleTitle });
    setAssignModalOpen(true);
  };

  const filteredModules = modules.filter((m) => {
    if (searchQuery && !m.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (statusFilter !== "all" && m.status !== statusFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Training Modules</h1>
          <p className="text-muted-foreground">Manage training content and assignments</p>
        </div>
        <Button><Plus className="h-4 w-4 mr-2" />Create Module</Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search modules..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" />
        </div>
        <FilterSelect value={categoryFilter} onChange={setCategoryFilter} options={categories} placeholder="Category" className="w-40" />
        <FilterSelect value={statusFilter} onChange={setStatusFilter} options={[{ value: "published", label: "Published" }, { value: "draft", label: "Draft" }, { value: "archived", label: "Archived" }]} placeholder="Status" className="w-36" />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredModules.map((module) => (
          <Card key={module.id} className="overflow-hidden">
            <div className="h-32 bg-muted flex items-center justify-center text-5xl">{module.thumbnail}</div>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold">{module.title}</h3>
                  <p className="text-sm text-muted-foreground">{module.category}</p>
                </div>
                <Badge variant={module.status === "published" ? "default" : module.status === "draft" ? "secondary" : "outline"}>{module.status}</Badge>
              </div>
              <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Play className="h-3 w-3" />{module.duration}</span>
                <span className="flex items-center gap-1"><Users className="h-3 w-3" />{module.assignedUsers} users</span>
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0 flex justify-between">
              <Button variant="outline" size="sm" onClick={() => openAssignModal(module.id, module.title)}><Users className="h-4 w-4 mr-1" />Assign</Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem><Edit className="h-4 w-4 mr-2" />Edit</DropdownMenuItem>
                  <DropdownMenuItem><Archive className="h-4 w-4 mr-2" />Archive</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardFooter>
          </Card>
        ))}
      </div>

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
