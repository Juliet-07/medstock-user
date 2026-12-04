import { useState } from "react";
import { Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Building2, Loader2, Plus } from "lucide-react";
import ManagerDashboardLayout from "@/components/layout/ManagerDashboardLayout";
import axiosInstance from "@/lib/axiosInstance";
import { SUBSCRIPTION_KEY } from "@/hooks/useSubscription";
import { parseApiError } from "@/lib/apiError";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface Branch {
  id: string;
  name: string;
  location: string;
  phone?: string;
  isActive: boolean;
  staffCount: number;
}

interface BranchesResponse {
  limit: number | null;
  used: number;
  branches: Branch[];
}

const empty = { name: "", location: "", phone: "" };

export default function Branches() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(empty);
  const [limitHit, setLimitHit] = useState(false);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["branches"],
    queryFn: async () =>
      (await axiosInstance.get<BranchesResponse>("/manager/branches")).data,
  });

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ["branches"] });
    queryClient.invalidateQueries({ queryKey: SUBSCRIPTION_KEY });
    queryClient.invalidateQueries({ queryKey: ["my-staff"] });
    queryClient.invalidateQueries({ queryKey: ["billing"] });
  };
  const onError = (title: string) => (err: unknown) => {
    const { message, code } = parseApiError(err);
    if (code === "PLAN_LIMIT_REACHED") setLimitHit(true);
    toast({ variant: "destructive", title, description: message });
  };

  const create = useMutation({
    mutationFn: () =>
      axiosInstance.post("/manager/branches", {
        name: form.name.trim(),
        location: form.location.trim(),
        ...(form.phone.trim() ? { phone: form.phone.trim() } : {}),
      }),
    onSuccess: () => {
      setOpen(false);
      setForm(empty);
      setLimitHit(false);
      refresh();
      toast({ title: "Branch added" });
    },
    onError: onError("Could not add the branch"),
  });

  const toggle = useMutation({
    mutationFn: (b: Branch) =>
      axiosInstance.patch(`/manager/branches/${b.id}`, {
        isActive: !b.isActive,
      }),
    onSuccess: (_, b) => {
      refresh();
      toast({
        title: b.isActive ? "Branch turned off" : "Branch turned on",
        description: b.isActive
          ? "Its staff are now not assigned to any branch."
          : undefined,
      });
    },
    onError: onError("Could not change the branch"),
  });

  const limit = data?.limit ?? null;
  const used = data?.used ?? 0;
  const atLimit = limit !== null && used >= limit;

  return (
    <ManagerDashboardLayout>
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-display text-2xl font-bold">Branches</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              The locations your pharmacy runs from. Assign staff to a branch on
              the Staff page.
            </p>
          </div>
          <Button onClick={() => setOpen(true)} disabled={atLimit || isLoading}>
            <Plus className="mr-2 size-4" aria-hidden />
            Add branch
          </Button>
        </div>

        {data && (
          <div className="rounded-xl border bg-card p-4 shadow-card">
            <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
              <p className="font-medium">Branches on your plan</p>
              <p
                className={cn(
                  "tabular-nums",
                  atLimit
                    ? "font-semibold text-destructive"
                    : "text-muted-foreground",
                )}
              >
                {used} of {limit === null ? "unlimited" : limit} in use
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
            {(atLimit || limitHit) && (
              <p className="mt-3 text-sm" role="status">
                You have used every branch on this plan.{" "}
                <Link
                  to="/manager/billing"
                  className="font-medium text-primary hover:underline"
                >
                  Upgrade your plan
                </Link>{" "}
                or turn off a branch you no longer use.
              </p>
            )}
          </div>
        )}

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2
              className="size-6 animate-spin text-muted-foreground"
              aria-label="Loading"
            />
          </div>
        ) : isError || !data ? (
          <div className="py-16 text-center">
            <p className="text-sm text-destructive">
              We could not load your branches.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-3"
              onClick={() => refetch()}
            >
              Try again
            </Button>
          </div>
        ) : data.branches.length === 0 ? (
          <div className="rounded-xl border border-dashed bg-card px-6 py-14 text-center">
            <Building2
              className="mx-auto size-8 text-muted-foreground"
              aria-hidden
            />
            <h2 className="mt-3 font-semibold">No branches yet</h2>
            <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">
              If your pharmacy runs from more than one location, add each one
              here so you can assign staff to it. A single location does not
              need a branch.
            </p>
            <Button
              className="mt-5"
              onClick={() => setOpen(true)}
              disabled={atLimit}
            >
              <Plus className="mr-2 size-4" aria-hidden />
              Add your first branch
            </Button>
          </div>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {data.branches.map((b) => (
              <li
                key={b.id}
                className={cn(
                  "rounded-xl border bg-card p-5 shadow-card",
                  !b.isActive && "opacity-70",
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Building2 className="size-5" aria-hidden />
                    </span>
                    <div>
                      <p className="font-semibold">{b.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {b.location}
                      </p>
                      {b.phone && (
                        <p className="text-sm text-muted-foreground">
                          {b.phone}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    {!b.isActive && <Badge variant="secondary">Off</Badge>}
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between border-t pt-3 text-sm">
                  <span className="text-muted-foreground">
                    {b.staffCount} staff{" "}
                    {b.staffCount === 1 ? "member" : "members"}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    disabled={toggle.isPending}
                    onClick={() => toggle.mutate(b)}
                  >
                    {b.isActive ? "Turn off" : "Turn on"}
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Add a branch</DialogTitle>
            <DialogDescription>
              Staff can be assigned to it once it exists.
            </DialogDescription>
          </DialogHeader>
          <form
            className="mt-2 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              create.mutate();
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="b-name">Branch name</Label>
              <Input
                id="b-name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Remera branch"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="b-location">Location</Label>
              <Input
                id="b-location"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="KG 11 Ave, Kigali"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="b-phone">Phone (optional)</Label>
              <Input
                id="b-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={create.isPending}>
                {create.isPending ? "Adding…" : "Add branch"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </ManagerDashboardLayout>
  );
}
