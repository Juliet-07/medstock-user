import axiosInstance from "@/lib/axiosInstance";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import ManagerDashboardLayout from "@/components/layout/ManagerDashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { formatDate } from "@/lib/utils";
import { useState } from "react";

interface PendingMedicine {
  id: string;
  name: string;
  category: string;
  batchNumber: string;
  currentStock: number;
  expiryDate: string;
  submittedBy: { firstName: string; lastName: string };
  createdAt: string;
  status: string;
}

export default function PendingMedicines() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  // --- Fetch pending medicines ---
  const getPendingMedicines = async () => {
    const response = await axiosInstance.get("/manager/medicines?status=PENDING");
    console.log(response)
    return response.data;
  };

  const {
    data: medicines = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["pending-medicines"],
    queryFn: getPendingMedicines,
    staleTime: 5 * 60 * 1000,
  });

  // Filter only pending on the frontend as a safety net
  const pending = medicines.filter((m: PendingMedicine) => m.status === "PENDING");

  // --- Approve / Reject ---
  const handleAction = async (id: string, action: "approve" | "reject") => {
    setActionLoading(id + action);
    try {
      await axiosInstance.post(`/manager/medicines/${id}/${action}`);
      toast({
        title: action === "approve" ? "Medicine approved" : "Medicine rejected",
        description:
          action === "approve"
            ? "Medicine has been added to the inventory."
            : "Medicine has been archived.",
      });
      refetch();
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Action Failed",
        description: `Failed to ${action} medicine. Please try again.`,
      });
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <ManagerDashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Pending Approvals</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Review and approve medicines submitted by staff.
          </p>
        </div>

        {isLoading ? (
          <p className="text-sm text-muted-foreground text-center py-12">Loading pending approvals...</p>
        ) : isError ? (
          <div className="text-center py-12 space-y-3">
            <p className="text-sm text-destructive">Failed to load pending medicines.</p>
            <Button variant="outline" size="sm" onClick={() => refetch()}>Retry</Button>
          </div>
        ) : pending.length === 0 ? (
          <div className="bg-card rounded-xl border shadow-card p-12 text-center">
            <Check className="w-10 h-10 mx-auto mb-3 text-success opacity-60" />
            <p className="text-muted-foreground">All caught up! No pending approvals.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {pending.map((med: PendingMedicine) => (
              <div key={med.id} className="bg-card rounded-xl border shadow-card p-5 animate-fade-in">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-display font-semibold text-foreground">{med.name}</h3>
                      <Badge variant="secondary">{med.category}</Badge>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                      <div>
                        <span className="text-muted-foreground">Batch:</span>{" "}
                        <span className="font-mono text-xs text-foreground">{med.batchNumber}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Qty:</span>{" "}
                        <span className="text-foreground font-medium">{med.currentStock}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Expiry:</span>{" "}
                        <span className="text-foreground">{formatDate(med.expiryDate)}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">By:</span>{" "}
                        <span className="text-foreground">
                          {med.submittedBy?.firstName} {med.submittedBy?.lastName}
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Submitted:</span>{" "}
                        <span className="text-foreground">{formatDate(med.createdAt)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 shrink-0">
                    <Button
                      variant="default"
                      size="sm"
                      disabled={actionLoading === med.id + "approve"}
                      onClick={() => handleAction(med.id, "approve")}
                    >
                      <Check className="w-4 h-4 mr-1" />
                      {actionLoading === med.id + "approve" ? "Approving..." : "Approve"}
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      disabled={actionLoading === med.id + "reject"}
                      onClick={() => handleAction(med.id, "reject")}
                    >
                      <X className="w-4 h-4 mr-1" />
                      {actionLoading === med.id + "reject" ? "Rejecting..." : "Reject"}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </ManagerDashboardLayout>
  );
}