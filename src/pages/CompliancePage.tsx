import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, Send, TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const departmentData = [
  { name: "Operations", rate: 92 },
  { name: "Engineering", rate: 88 },
  { name: "Sales", rate: 76 },
  { name: "Marketing", rate: 84 },
  { name: "HR", rate: 95 },
];

const roleData = [
  { name: "Employee", value: 65, color: "hsl(var(--chart-1))" },
  { name: "Manager", value: 20, color: "hsl(var(--chart-2))" },
  { name: "Supervisor", value: 15, color: "hsl(var(--chart-3))" },
];

const overdueItems = [
  { user: "John Smith", module: "Fire Safety", dueDate: "Jan 5", daysOverdue: 7 },
  { user: "Sarah Johnson", module: "OSHA Hazard", dueDate: "Jan 8", daysOverdue: 4 },
  { user: "Mike Wilson", module: "PPE Requirements", dueDate: "Jan 10", daysOverdue: 2 },
];

const CompliancePage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Compliance Dashboard</h1>
          <p className="text-muted-foreground">Monitor training compliance across the organization</p>
        </div>
        <Button><Download className="h-4 w-4 mr-2" />Export Report</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card><CardContent className="p-6"><div className="flex items-center gap-4"><CheckCircle className="h-10 w-10 text-success" /><div><p className="text-sm text-muted-foreground">Overall Compliance</p><p className="text-2xl font-bold">87%</p></div></div></CardContent></Card>
        <Card><CardContent className="p-6"><div className="flex items-center gap-4"><TrendingUp className="h-10 w-10 text-primary" /><div><p className="text-sm text-muted-foreground">This Month</p><p className="text-2xl font-bold">+12%</p></div></div></CardContent></Card>
        <Card><CardContent className="p-6"><div className="flex items-center gap-4"><Clock className="h-10 w-10 text-warning" /><div><p className="text-sm text-muted-foreground">Due This Week</p><p className="text-2xl font-bold">45</p></div></div></CardContent></Card>
        <Card><CardContent className="p-6"><div className="flex items-center gap-4"><AlertTriangle className="h-10 w-10 text-destructive" /><div><p className="text-sm text-muted-foreground">Overdue</p><p className="text-2xl font-bold">23</p></div></div></CardContent></Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card><CardHeader><CardTitle>Completion by Department</CardTitle></CardHeader><CardContent><div className="h-[250px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={departmentData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="name" tick={{ fontSize: 11 }} /><YAxis domain={[0, 100]} /><Tooltip /><Bar dataKey="rate" fill="hsl(var(--primary))" radius={4} /></BarChart></ResponsiveContainer></div></CardContent></Card>
        <Card><CardHeader><CardTitle>Completion by Role</CardTitle></CardHeader><CardContent><div className="h-[250px]"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={roleData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" label={({ name, value }) => `${name}: ${value}%`}>{roleData.map((entry, i) => <Cell key={i} fill={entry.color} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div></CardContent></Card>
      </div>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-warning" />Overdue Training</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader><TableRow><TableHead>User</TableHead><TableHead>Module</TableHead><TableHead>Due Date</TableHead><TableHead>Days Overdue</TableHead><TableHead>Actions</TableHead></TableRow></TableHeader>
            <TableBody>
              {overdueItems.map((item, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{item.user}</TableCell>
                  <TableCell>{item.module}</TableCell>
                  <TableCell>{item.dueDate}</TableCell>
                  <TableCell><Badge variant="destructive">{item.daysOverdue}d</Badge></TableCell>
                  <TableCell><Button size="sm" variant="outline"><Send className="h-3 w-3 mr-1" />Remind</Button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default CompliancePage;
