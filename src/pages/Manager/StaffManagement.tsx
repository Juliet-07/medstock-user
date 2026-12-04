import { useState } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "@/lib/axiosInstance";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import ManagerDashboardLayout from "@/components/layout/ManagerDashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { formatDate } from "@/lib/utils";
import { parseApiError } from "@/lib/apiError";
import { useSubscription, SUBSCRIPTION_KEY } from "@/hooks/useSubscription";
import { cn } from "@/lib/utils";

interface StaffMember {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  status: string;
  branch: { id: string; name: string | null } | null;
  createdAt: string;
}

interface BranchOption {
  id: string;
  name: string;
  isActive: boolean;
}

const NO_BRANCH = "none";

export default function StaffManagement() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [limitMessage, setLimitMessage] = useState<string | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { data: subscription } = useSubscription();

  const initialValues = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phoneNumber: "",
  };

  const [createStaff, setCreateStaff] = useState(initialValues);
  const [branchId, setBranchId] = useState<string>(NO_BRANCH);
  const { firstName, lastName, email, password, phoneNumber } = createStaff;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCreateStaff((prev) => ({ ...prev, [name]: value }));
  };

  const {
    data: myStaff = [],
    isLoading,
    isError,
    refetch,
  } = useQuery<StaffMember[]>({
    queryKey: ["my-staff"],
    queryFn: async () => (await axiosInstance.get("/manager/my-staff")).data,
    staleTime: 60 * 1000,
  });

  const { data: branchData } = useQuery<{ branches: BranchOption[] }>({
    queryKey: ["branches"],
    queryFn: async () => (await axiosInstance.get("/manager/branches")).data,
    staleTime: 60 * 1000,
  });
  const branches = (branchData?.branches ?? []).filter((b) => b.isActive);

  const used = subscription?.usage.staff ?? 0;
  const limit = subscription?.limits.maxStaff ?? null;
  const atLimit = limit !== null && used >= limit;

  const refreshAll = () => {
    queryClient.invalidateQueries({ queryKey: ["my-staff"] });
    queryClient.invalidateQueries({ queryKey: ["branches"] });
    queryClient.invalidateQueries({ queryKey: SUBSCRIPTION_KEY });
    queryClient.invalidateQueries({ queryKey: ["billing"] });
  };

  const handleApiError = (err: unknown, title: string) => {
    const { message, code } = parseApiError(err);
    if (code === "PLAN_LIMIT_REACHED") setLimitMessage(message);
    toast({ variant: "destructive", title, description: message });
  };

  const setStatus = useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: string;
      status: "ACTIVE" | "SUSPENDED";
    }) => axiosInstance.patch(`/manager/staff/${id}/status`, { status }),
    onSuccess: (_, v) => {
      refreshAll();
      toast({
        title:
          v.status === "SUSPENDED" ? "Account suspended" : "Account activated",
      });
    },
    onError: (err) => handleApiError(err, "Could not change the account"),
  });

  const setBranch = useMutation({
    mutationFn: ({ id, branchId }: { id: string; branchId: string | null }) =>
      axiosInstance.patch(`/manager/staff/${id}/branch`, { branchId }),
    onSuccess: refreshAll,
    onError: (err) => handleApiError(err, "Could not change the branch"),
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axiosInstance.post("/manager/create-staff", {
        ...createStaff,
        ...(!phoneNumber ? { phoneNumber: undefined } : {}),
        ...(branchId !== NO_BRANCH ? { branchId } : {}),
      });
      toast({
        title: "Staff account created",
        description: "Login credentials have been sent by email.",
      });
      setCreateStaff(initialValues);
      setBranchId(NO_BRANCH);
      setDialogOpen(false);
      setLimitMessage(null);
      refreshAll();
    } catch (err) {
      handleApiError(err, "Could not create the account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ManagerDashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              Staff Management
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Manage staff accounts for your pharmacy
            </p>
          </div>
          <Button onClick={() => setDialogOpen(true)} disabled={atLimit}>
            <Plus className="w-4 h-4 mr-2" />
            Add Staff
          </Button>
        </div>

        {subscription && (
          <div className="rounded-xl border bg-card p-4 shadow-card">
            <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
              <p className="font-medium">
                Staff accounts on your {subscription.plan.name}{" "}
                {subscription.isTrial ? "" : "plan"}
              </p>
              <p
                className={cn(
                  "tabular-nums",
                  atLimit
                    ? "font-semibold text-destructive"
                    : "text-muted-foreground",
                )}
              >
                {used} of {limit === null ? "unlimited" : limit} used
              </p>
            </div>
            <Progress
              value={
                limit === null
                  ? 0
                  : Math.min(100, (used / Math.max(limit, 1)) * 100)
              }
              className={cn("mt-2 h-2", atLimit && "[&>div]:bg-destructive")}
            />
            {(atLimit || limitMessage) && (
              <p className="mt-3 text-sm" role="status">
                {limitMessage ??
                  "You have used every staff account on this plan."}{" "}
                <Link
                  to="/manager/billing"
                  className="font-medium text-primary hover:underline"
                >
                  Upgrade your plan
                </Link>{" "}
                or suspend an account you no longer need. Suspended accounts do
                not count.
              </p>
            )}
          </div>
        )}

        <div className="bg-card rounded-xl border shadow-card overflow-x-auto">
          {isLoading ? (
            <p className="text-sm text-muted-foreground text-center py-12">
              Loading staff...
            </p>
          ) : isError ? (
            <div className="text-center py-12 space-y-3">
              <p className="text-sm text-destructive">
                Failed to load staff members.
              </p>
              <Button variant="outline" size="sm" onClick={() => refetch()}>
                Retry
              </Button>
            </div>
          ) : (
            <table className="w-full min-w-[44rem] text-sm">
              <thead>
                <tr className="border-b bg-muted/30">
                  <th className="text-left p-4 font-medium text-muted-foreground">
                    Name
                  </th>
                  <th className="text-left p-4 font-medium text-muted-foreground">
                    Email
                  </th>
                  <th className="text-left p-4 font-medium text-muted-foreground">
                    Branch
                  </th>
                  <th className="text-left p-4 font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-left p-4 font-medium text-muted-foreground">
                    Created
                  </th>
                  <th className="p-4">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {myStaff.map((s) => (
                  <tr
                    key={s.id}
                    className="border-b last:border-0 hover:bg-muted/20 transition-colors"
                  >
                    <td className="p-4 font-medium text-foreground">
                      {s.firstName + " " + s.lastName}
                    </td>
                    <td className="p-4 text-muted-foreground">{s.email}</td>
                    <td className="p-4">
                      <Select
                        value={s.branch?.id ?? NO_BRANCH}
                        onValueChange={(v) =>
                          setBranch.mutate({
                            id: s.id,
                            branchId: v === NO_BRANCH ? null : v,
                          })
                        }
                      >
                        <SelectTrigger
                          className="h-9 w-48"
                          aria-label={`Branch for ${s.firstName} ${s.lastName}`}
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value={NO_BRANCH}>No branch</SelectItem>
                          {branches.map((b) => (
                            <SelectItem key={b.id} value={b.id}>
                              {b.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </td>
                    <td className="p-4">
                      <Badge
                        variant={
                          s.status === "ACTIVE" ? "default" : "secondary"
                        }
                      >
                        {s.status === "ACTIVE" ? "Active" : "Suspended"}
                      </Badge>
                    </td>
                    <td className="p-4 text-muted-foreground">
                      {formatDate(s.createdAt)}
                    </td>
                    <td className="p-4 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        disabled={setStatus.isPending}
                        onClick={() =>
                          setStatus.mutate({
                            id: s.id,
                            status:
                              s.status === "ACTIVE" ? "SUSPENDED" : "ACTIVE",
                          })
                        }
                      >
                        {s.status === "ACTIVE" ? "Suspend" : "Activate"}
                      </Button>
                    </td>
                  </tr>
                ))}
                {myStaff.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="p-12 text-center text-muted-foreground"
                    >
                      <Users className="w-8 h-8 mx-auto mb-2 opacity-40" />
                      No staff members yet. Add the first one to start recording
                      stock.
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
            <DialogDescription>
              Create a new staff account for your pharmacy.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4 mt-2">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name *</Label>
              <Input
                id="firstName"
                placeholder="Jane"
                name="firstName"
                value={firstName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name *</Label>
              <Input
                id="lastName"
                placeholder="Doe"
                name="lastName"
                value={lastName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                name="email"
                value={email}
                onChange={handleChange}
                placeholder="jane@pharmacy.com"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phoneNumber">Phone</Label>
              <Input
                id="phoneNumber"
                type="tel"
                placeholder="+250 788 000 000"
                name="phoneNumber"
                value={phoneNumber}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="branch">Branch</Label>
              <Select value={branchId} onValueChange={setBranchId}>
                <SelectTrigger id="branch">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={NO_BRANCH}>No branch</SelectItem>
                  {branches.map((b) => (
                    <SelectItem key={b.id} value={b.id}>
                      {b.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password *</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                name="password"
                value={password}
                onChange={handleChange}
                required
              />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
              >
                Cancel
              </Button>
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
