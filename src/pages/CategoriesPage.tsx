import { useState } from "react";
import { Plus, GripVertical, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

const categories = [
  { id: 1, name: "Fire Safety", moduleCount: 8, active: true },
  { id: 2, name: "OSHA General", moduleCount: 12, active: true },
  { id: 3, name: "Fall Protection", moduleCount: 5, active: true },
  { id: 4, name: "Electrical Safety", moduleCount: 6, active: true },
  { id: 5, name: "Hazmat", moduleCount: 4, active: false },
];

const CategoriesPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Categories</h1>
          <p className="text-muted-foreground">Manage OSHA training categories</p>
        </div>
        <Button><Plus className="h-4 w-4 mr-2" />Add Category</Button>
      </div>

      <Card>
        <Table>
          <TableHeader><TableRow><TableHead className="w-12"></TableHead><TableHead>Name</TableHead><TableHead>Modules</TableHead><TableHead>Status</TableHead><TableHead className="w-24">Actions</TableHead></TableRow></TableHeader>
          <TableBody>
            {categories.map((cat) => (
              <TableRow key={cat.id}>
                <TableCell><GripVertical className="h-4 w-4 text-muted-foreground cursor-grab" /></TableCell>
                <TableCell className="font-medium">{cat.name}</TableCell>
                <TableCell><Badge variant="secondary">{cat.moduleCount} modules</Badge></TableCell>
                <TableCell><Switch checked={cat.active} /></TableCell>
                <TableCell><div className="flex gap-1"><Button size="icon" variant="ghost" className="h-8 w-8"><Edit className="h-4 w-4" /></Button><Button size="icon" variant="ghost" className="h-8 w-8 text-destructive"><Trash2 className="h-4 w-4" /></Button></div></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
};

export default CategoriesPage;
