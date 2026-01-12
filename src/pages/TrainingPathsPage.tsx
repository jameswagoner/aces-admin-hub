import { Plus, MoreHorizontal, Copy, Users, GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const paths = [
  { id: 1, name: "New Hire Safety Orientation", description: "Complete safety training for all new employees", modules: 5, roles: ["Employee"], autoAssign: true },
  { id: 2, name: "Manager Safety Certification", description: "Advanced safety training for supervisors", modules: 8, roles: ["Manager", "Supervisor"], autoAssign: false },
  { id: 3, name: "Annual Compliance Refresh", description: "Yearly mandatory training updates", modules: 3, roles: ["All"], autoAssign: true },
];

const TrainingPathsPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Training Paths</h1>
          <p className="text-muted-foreground">Create structured learning journeys</p>
        </div>
        <Button><Plus className="h-4 w-4 mr-2" />Create Path</Button>
      </div>

      <div className="grid gap-4">
        {paths.map((path) => (
          <Card key={path.id}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle className="text-lg">{path.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{path.description}</p>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Edit</DropdownMenuItem>
                  <DropdownMenuItem><Copy className="h-4 w-4 mr-2" />Duplicate</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-6 text-sm">
                <span className="flex items-center gap-2"><GripVertical className="h-4 w-4 text-muted-foreground" />{path.modules} modules</span>
                <span className="flex items-center gap-2"><Users className="h-4 w-4 text-muted-foreground" />{path.roles.join(", ")}</span>
                {path.autoAssign && <Badge variant="secondary">Auto-assign new hires</Badge>}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TrainingPathsPage;
