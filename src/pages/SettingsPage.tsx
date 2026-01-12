import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const SettingsPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Manage platform configuration</p>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card>
            <CardHeader><CardTitle>Company Settings</CardTitle><CardDescription>Configure your organization details</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2"><Label>Company Name</Label><Input defaultValue="ACES Corporation" /></div>
              <div className="space-y-2"><Label>Timezone</Label><Input defaultValue="America/New_York" /></div>
              <Button>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader><CardTitle>Notification Preferences</CardTitle><CardDescription>Configure automated reminders</CardDescription></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between"><div><p className="font-medium">Training Reminders</p><p className="text-sm text-muted-foreground">Send reminders before due dates</p></div><Switch defaultChecked /></div>
              <div className="flex items-center justify-between"><div><p className="font-medium">Overdue Alerts</p><p className="text-sm text-muted-foreground">Notify managers of overdue training</p></div><Switch defaultChecked /></div>
              <div className="flex items-center justify-between"><div><p className="font-medium">Completion Notifications</p><p className="text-sm text-muted-foreground">Notify when training is completed</p></div><Switch /></div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations">
          <Card>
            <CardHeader><CardTitle>Integrations</CardTitle><CardDescription>Connect external services</CardDescription></CardHeader>
            <CardContent><p className="text-muted-foreground">No integrations configured. Contact support to set up S3, email, or HRIS integrations.</p></CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SettingsPage;
