import { useState } from "react";
import axiosInstance from "@/lib/axiosInstance";
import { useQuery } from "@tanstack/react-query";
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
import { formatDate } from "@/lib/utils";

interface StaffMember {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  status: string;
  createdAt: string;
}

export default function StaffManagement() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const initialValues = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phoneNumber: "",
  };

  const [createStaff, setCreateStaff] = useState(initialValues);
  const { firstName, lastName, email, password, phoneNumber } = createStaff;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCreateStaff((prev) => ({ ...prev, [name]: value }));
  };

  const getMyStaff = async () => {
    const response = await axiosInstance.get("/manager/my-staff");
    return response.data;
  };

  const {
    data: myStaff = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["my-staff"],
    queryFn: getMyStaff,
    staleTime: 5 * 60 * 1000,
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    axiosInstance
      .post("/manager/create-staff", createStaff)
      .then((response) => {
        if (response.status === 201) {
          toast({
            title: "Staff account created",
            description: "Login credentials have been sent via email.",
          });
          setCreateStaff(initialValues);
          setDialogOpen(false);
          refetch();
        }
      })
      .catch((error) => {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Registration Failed",
          description: "There was an error submitting your request. Please try again.",
        });
      })
      .finally(() => {
        setLoading(false);
      });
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
          {isLoading ? (
            <p className="text-sm text-muted-foreground text-center py-12">Loading staff...</p>
          ) : isError ? (
            <div className="text-center py-12 space-y-3">
              <p className="text-sm text-destructive">Failed to load staff members.</p>
              <Button variant="outline" size="sm" onClick={() => refetch()}>Retry</Button>
            </div>
          ) : (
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
                {myStaff.map((s: StaffMember) => (
                  <tr key={s.id} className="border-b last:border-0 hover:bg-muted/20 transition-colors">
                    <td className="p-4 font-medium text-foreground">{s.firstName + " " + s.lastName}</td>
                    <td className="p-4 text-muted-foreground">{s.email}</td>
                    <td className="p-4">
                      <Badge variant={s.status === "ACTIVE" ? "default" : "secondary"}>
                        {s.status}
                      </Badge>
                    </td>
                    <td className="p-4 text-muted-foreground">{formatDate(s.createdAt)}</td>
                  </tr>
                ))}
                {myStaff.length === 0 && (
                  <tr>
                    <td colSpan={4} className="p-12 text-center text-muted-foreground">
                      <Users className="w-8 h-8 mx-auto mb-2 opacity-40" />
                      No staff members yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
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
              <Label htmlFor="firstName">First Name *</Label>
              <Input id="firstName" placeholder="Jane" name="firstName" value={firstName} onChange={handleChange} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name *</Label>
              <Input id="lastName" placeholder="Doe" name="lastName" value={lastName} onChange={handleChange} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input id="email" type="email" name="email" value={email} onChange={handleChange} placeholder="jane@pharmacy.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phoneNumber">Phone</Label>
              <Input id="phoneNumber" type="tel" placeholder="+1 234 567 890" name="phoneNumber" value={phoneNumber} onChange={handleChange} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password *</Label>  {/* ✅ fixed wrong htmlFor */}
              <Input id="password" type="password" placeholder="••••••••" name="password" value={password} onChange={handleChange} required />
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