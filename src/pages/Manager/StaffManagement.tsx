import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import ManagerDashboardLayout from "@/components/layout/ManagerDashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Plus, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface StaffMember {
  id: number;
  name: string;
  email: string;
  status: "active" | "inactive";
  createdAt: string;
}

const initialStaff: StaffMember[] = [
  { id: 1, name: "Sarah Johnson", email: "sarah@pharmacare.com", status: "active", createdAt: "Jan 15, 2026" },
  { id: 2, name: "Mark Thompson", email: "mark@pharmacare.com", status: "active", createdAt: "Feb 1, 2026" },
  { id: 3, name: "Emily Chen", email: "emily@pharmacare.com", status: "inactive", createdAt: "Feb 10, 2026" },
];

export default function StaffManagement() {
  const [searchParams] = useSearchParams();
  const role = (searchParams.get("role") as "staff" | "manager") || "manager";
  const [staff] = useState(initialStaff);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast({ title: "Staff account created", description: "Login credentials have been sent via email." });
      setLoading(false);
      setDialogOpen(false);
    }, 600);
  };

  return (
    <ManagerDashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">Staff Management</h1>
            <p className="text-muted-foreground text-sm mt-1">Manage staff accounts for your pharmacy</p>
          </div>
          <Button onClick={() => setDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Staff
          </Button>
        </div>

        <div className="bg-card rounded-xl border shadow-card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/30">
                <th className="text-left p-4 font-medium text-muted-foreground">Name</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Email</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Created</th>
              </tr>
            </thead>
            <tbody>
              {staff.map((s) => (
                <tr key={s.id} className="border-b last:border-0 hover:bg-muted/20 transition-colors">
                  <td className="p-4 font-medium text-foreground">{s.name}</td>
                  <td className="p-4 text-muted-foreground">{s.email}</td>
                  <td className="p-4">
                    <Badge variant={s.status === "active" ? "default" : "secondary"}>
                      {s.status}
                    </Badge>
                  </td>
                  <td className="p-4 text-muted-foreground">{s.createdAt}</td>
                </tr>
              ))}
              {staff.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-12 text-center text-muted-foreground">
                    <Users className="w-8 h-8 mx-auto mb-2 opacity-40" />
                    No staff members yet
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">Add Staff Member</DialogTitle>
            <DialogDescription>Create a new staff account for your pharmacy.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4 mt-2">
            <div className="space-y-2">
              <Label htmlFor="staffName">Full Name *</Label>
              <Input id="staffName" placeholder="Jane Doe" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="staffEmail">Email *</Label>
              <Input id="staffEmail" type="email" placeholder="jane@pharmacy.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="staffPhone">Phone</Label>
              <Input id="staffPhone" type="tel" placeholder="+1 234 567 890" />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={loading}>
                {loading ? "Creating..." : "Create Account"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </ManagerDashboardLayout>
  );
}
