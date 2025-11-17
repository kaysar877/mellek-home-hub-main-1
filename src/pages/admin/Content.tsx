import { FileText, Image, Bell, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function Content() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Content Management</h1>
        <p className="text-muted-foreground mt-1">Manage website content and categories</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="card-3d p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-lg font-bold">Homepage Content</h3>
          </div>
          <div className="space-y-4">
            <div>
              <Label htmlFor="hero-title">Hero Title</Label>
              <Input id="hero-title" placeholder="Find Your Dream Property" className="mt-2" />
            </div>
            <div>
              <Label htmlFor="hero-subtitle">Hero Subtitle</Label>
              <Textarea id="hero-subtitle" placeholder="Discover the best real estate deals..." className="mt-2" rows={3} />
            </div>
            <Button className="w-full">Update Homepage</Button>
          </div>
        </Card>

        <Card className="card-3d p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
              <Image className="w-5 h-5 text-success" />
            </div>
            <h3 className="text-lg font-bold">Hero Images</h3>
          </div>
          <div className="space-y-4">
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-smooth cursor-pointer">
              <Image className="w-12 h-12 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">Click to upload hero image</p>
              <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 5MB</p>
            </div>
            <Button className="w-full" variant="outline">
              <Plus className="w-4 h-4 mr-2" />
              Add New Image
            </Button>
          </div>
        </Card>
      </div>

      <Card className="card-3d p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
            <Bell className="w-5 h-5 text-warning" />
          </div>
          <h3 className="text-lg font-bold">Notification System</h3>
        </div>
        <div className="space-y-4">
          <div>
            <Label htmlFor="notification-title">Notification Title</Label>
            <Input id="notification-title" placeholder="New Feature Alert" className="mt-2" />
          </div>
          <div>
            <Label htmlFor="notification-message">Message</Label>
            <Textarea id="notification-message" placeholder="We\'ve added new features..." className="mt-2" rows={3} />
          </div>
          <div className="flex gap-4">
            <Button className="flex-1">Send to All Users</Button>
            <Button variant="outline" className="flex-1">Schedule</Button>
          </div>
        </div>
      </Card>

      <Card className="card-3d p-6">
        <h3 className="text-lg font-bold mb-6">Property Categories</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["Villas", "Apartments", "Land", "Commercial", "Offices", "Studios", "Townhouses", "Penthouses"].map((category) => (
            <div key={category} className="p-4 border border-border rounded-lg hover:border-primary transition-smooth cursor-pointer">
              <p className="font-medium text-center">{category}</p>
            </div>
          ))}
        </div>
        <Button className="w-full mt-6" variant="outline">
          <Plus className="w-4 h-4 mr-2" />
          Add Category
        </Button>
      </Card>
    </div>
  );
}
