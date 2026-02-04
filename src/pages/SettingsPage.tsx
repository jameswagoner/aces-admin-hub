import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { DepartmentModal, RoleModal } from "@/components/settings";
import { useToast } from "@/hooks/use-toast";

interface Department {
  id: string;
  name: string;
  description: string;
}

interface Role {
  id: string;
  name: string;
  description: string;
}

const initialDepartments: Department[] = [
  { id: "1", name: "Engineering", description: "Software development team" },
  { id: "2", name: "Sales", description: "Sales and business development" },
  { id: "3", name: "Marketing", description: "Marketing and communications" },
  { id: "4", name: "Human Resources", description: "HR and people operations" },
  { id: "5", name: "Finance", description: "Finance and accounting" },
];

const initialJobTitles: Role[] = [
  { id: "1", name: "Software Engineer", description: "Develops and maintains software applications" },
  { id: "2", name: "Sales Representative", description: "Manages client relationships and sales" },
  { id: "3", name: "Marketing Manager", description: "Leads marketing campaigns and strategy" },
  { id: "4", name: "HR Coordinator", description: "Supports human resources operations" },
  { id: "5", name: "Financial Analyst", description: "Analyzes financial data and reports" },
];

const SettingsPage = () => {
  const { toast } = useToast();
  const [departments, setDepartments] = useState<Department[]>(initialDepartments);
  const [jobTitles, setJobTitles] = useState<Role[]>(initialJobTitles);

  const [departmentModalOpen, setDepartmentModalOpen] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState<Department | null>(null);

  const [jobTitleModalOpen, setJobTitleModalOpen] = useState(false);
  const [editingJobTitle, setEditingJobTitle] = useState<Role | null>(null);

  const handleAddDepartment = () => {
    setEditingDepartment(null);
    setDepartmentModalOpen(true);
  };

  const handleEditDepartment = (department: Department) => {
    setEditingDepartment(department);
    setDepartmentModalOpen(true);
  };

  const handleSaveDepartment = (data: Omit<Department, "id"> & { id?: string }) => {
    if (data.id) {
      setDepartments((prev) =>
        prev.map((d) => (d.id === data.id ? { ...d, name: data.name, description: data.description } : d))
      );
      toast({ title: "Department updated", description: `${data.name} has been updated.` });
    } else {
      const newDepartment: Department = {
        id: Date.now().toString(),
        name: data.name,
        description: data.description,
      };
      setDepartments((prev) => [...prev, newDepartment]);
      toast({ title: "Department created", description: `${data.name} has been added.` });
    }
  };

  const handleDeleteDepartment = (id: string) => {
    const dept = departments.find((d) => d.id === id);
    setDepartments((prev) => prev.filter((d) => d.id !== id));
    toast({ title: "Department deleted", description: `${dept?.name} has been removed.` });
  };

  const handleAddJobTitle = () => {
    setEditingJobTitle(null);
    setJobTitleModalOpen(true);
  };

  const handleEditJobTitle = (jobTitle: Role) => {
    setEditingJobTitle(jobTitle);
    setJobTitleModalOpen(true);
  };

  const handleSaveJobTitle = (data: Omit<Role, "id"> & { id?: string }) => {
    if (data.id) {
      setJobTitles((prev) =>
        prev.map((r) => (r.id === data.id ? { ...r, name: data.name, description: data.description } : r))
      );
      toast({ title: "Job title updated", description: `${data.name} has been updated.` });
    } else {
      const newJobTitle: Role = {
        id: Date.now().toString(),
        name: data.name,
        description: data.description,
      };
      setJobTitles((prev) => [...prev, newJobTitle]);
      toast({ title: "Job title created", description: `${data.name} has been added.` });
    }
  };

  const handleDeleteJobTitle = (id: string) => {
    const jobTitle = jobTitles.find((r) => r.id === id);
    setJobTitles((prev) => prev.filter((r) => r.id !== id));
    toast({ title: "Job title deleted", description: `${jobTitle?.name} has been removed.` });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage platform configuration</p>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="departments">Departments</TabsTrigger>
          <TabsTrigger value="job-titles">Job Titles</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle>Company Settings</CardTitle>
              <CardDescription>Configure your organization details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Company Name</Label>
                <Input defaultValue="ACES Corporation" />
              </div>
              <div className="space-y-2">
                <Label>Timezone</Label>
                <Input defaultValue="America/New_York" />
              </div>
              <Button>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="departments">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Departments</CardTitle>
                <CardDescription>Manage organization departments</CardDescription>
              </div>
              <Button size="sm" onClick={handleAddDepartment}>
                <Plus className="h-4 w-4 mr-2" />
                Add Department
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="w-[100px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {departments.map((dept) => (
                    <TableRow key={dept.id}>
                      <TableCell className="font-medium">{dept.name}</TableCell>
                      <TableCell className="text-muted-foreground">{dept.description}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="icon" onClick={() => handleEditDepartment(dept)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDeleteDepartment(dept.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="job-titles">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Job Titles</CardTitle>
                <CardDescription>Manage organization job titles</CardDescription>
              </div>
              <Button size="sm" onClick={handleAddJobTitle}>
                <Plus className="h-4 w-4 mr-2" />
                Add Job Title
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead className="w-[100px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {jobTitles.map((jobTitle) => (
                    <TableRow key={jobTitle.id}>
                      <TableCell className="font-medium">{jobTitle.name}</TableCell>
                      <TableCell className="text-muted-foreground">{jobTitle.description}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="icon" onClick={() => handleEditJobTitle(jobTitle)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDeleteJobTitle(jobTitle.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Configure automated reminders</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Training Reminders</p>
                  <p className="text-sm text-muted-foreground">Send reminders before due dates</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Overdue Alerts</p>
                  <p className="text-sm text-muted-foreground">Notify managers of overdue training</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Completion Notifications</p>
                  <p className="text-sm text-muted-foreground">Notify when training is completed</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

      </Tabs>

      <DepartmentModal
        open={departmentModalOpen}
        onOpenChange={setDepartmentModalOpen}
        department={editingDepartment}
        onSave={handleSaveDepartment}
      />

      <RoleModal
        open={jobTitleModalOpen}
        onOpenChange={setJobTitleModalOpen}
        role={editingJobTitle}
        onSave={handleSaveJobTitle}
      />
    </div>
  );
};

export default SettingsPage;
