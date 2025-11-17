import { User, Lock, Percent, DollarSign, Globe } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Settings() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage platform settings and your profile</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="card-3d p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-lg font-bold">Admin Profile</h3>
          </div>
          <div className="space-y-4">
            <div className="flex justify-center mb-4">
              <Avatar className="w-24 h-24">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin" />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
            </div>
            <div>
              <Label htmlFor="admin-name">Full Name</Label>
              <Input id="admin-name" defaultValue="Admin User" className="mt-2" />
            </div>
            <div>
              <Label htmlFor="admin-email">Email</Label>
              <Input id="admin-email" type="email" defaultValue="admin@mellek.com" className="mt-2" />
            </div>
            <Button className="w-full">Update Profile</Button>
          </div>
        </Card>

        <Card className="card-3d p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
              <Lock className="w-5 h-5 text-destructive" />
            </div>
            <h3 className="text-lg font-bold">Security</h3>
          </div>
          <div className="space-y-4">
            <div>
              <Label htmlFor="current-password">Current Password</Label>
              <Input id="current-password" type="password" className="mt-2" />
            </div>
            <div>
              <Label htmlFor="new-password">New Password</Label>
              <Input id="new-password" type="password" className="mt-2" />
            </div>
            <div>
              <Label htmlFor="confirm-password">Confirm Password</Label>
              <Input id="confirm-password" type="password" className="mt-2" />
            </div>
            <Button className="w-full" variant="destructive">Change Password</Button>
          </div>
        </Card>
      </div>

      <Card className="card-3d p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
            <Percent className="w-5 h-5 text-success" />
          </div>
          <h3 className="text-lg font-bold">Platform Settings</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="commission">Commission Rate (%)</Label>
            <Input id="commission" type="number" defaultValue="3" className="mt-2" />
          </div>
          <div>
            <Label htmlFor="subscription">Monthly Subscription</Label>
            <Input id="subscription" type="number" defaultValue="99" className="mt-2" />
          </div>
        </div>
        <div className="space-y-4 mt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Enable Property Verification</p>
              <p className="text-sm text-muted-foreground">Require admin approval for new listings</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Email Notifications</p>
              <p className="text-sm text-muted-foreground">Send email alerts for new activities</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Maintenance Mode</p>
              <p className="text-sm text-muted-foreground">Put website in maintenance mode</p>
            </div>
            <Switch />
          </div>
        </div>
        <Button className="w-full mt-6">Save Settings</Button>
      </Card>
    </div>
  );
}
