import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Dashboard() {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold">FollowFast Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>API Connections</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Twilio Account SID</Label>
              <Input placeholder="AC..." />
            </div>
            <div className="space-y-2">
              <Label>Twilio Auth Token</Label>
              <Input type="password" />
            </div>
            <div className="space-y-2">
              <Label>Twilio Phone Number</Label>
              <Input placeholder="+1..." />
            </div>
            <div className="space-y-2">
              <Label>Resend API Key</Label>
              <Input type="password" placeholder="re_..." />
            </div>
            <Button>Save Settings</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Follow-Up Sequence</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[1, 2, 3, 4, 5].map(step => (
              <div key={step} className="border p-4 rounded-md space-y-2">
                <Label>Step {step} (Delay in mins)</Label>
                <Input type="number" placeholder="Delay" />
                <Label>Message / Email Body</Label>
                <Input placeholder="Message content..." />
              </div>
            ))}
            <Button>Save Sequence</Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Leads</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-500">No leads yet. Send a POST request to /api/webhook to add one.</p>
        </CardContent>
      </Card>
    </div>
  );
}
