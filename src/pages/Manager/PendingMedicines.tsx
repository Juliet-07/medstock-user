import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import ManagerDashboardLayout from "@/components/layout/ManagerDashboardLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, X, Eye } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PendingMedicine {
  id: number;
  name: string;
  category: string;
  batch: string;
  quantity: number;
  expiry: string;
  submittedBy: string;
  submittedAt: string;
  status: "pending" | "approved" | "rejected";
}

const initialPending: PendingMedicine[] = [
  { id: 1, name: "Amoxicillin 500mg", category: "Antibiotic", batch: "AMX-2026-001", quantity: 200, expiry: "2027-03-20", submittedBy: "Sarah J.", submittedAt: "Feb 24, 2026", status: "pending" },
  { id: 2, name: "Ibuprofen 200mg", category: "NSAID", batch: "IBU-2026-015", quantity: 500, expiry: "2027-08-15", submittedBy: "Mark T.", submittedAt: "Feb 25, 2026", status: "pending" },
  { id: 3, name: "Metformin 850mg", category: "Antidiabetic", batch: "MET-2026-008", quantity: 150, expiry: "2027-06-01", submittedBy: "Sarah J.", submittedAt: "Feb 25, 2026", status: "pending" },
];

export default function PendingMedicines() {
  const [searchParams] = useSearchParams();
  const role = (searchParams.get("role") as "staff" | "manager") || "manager";
  const [medicines, setMedicines] = useState(initialPending);
  const { toast } = useToast();

  const handleAction = (id: number, action: "approved" | "rejected") => {
    setMedicines((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: action } : m))
    );
    toast({
      title: action === "approved" ? "Medicine approved" : "Medicine rejected",
      description: action === "approved"
        ? "Medicine has been added to the inventory."
        : "Medicine has been archived.",
    });
  };

  const pending = medicines.filter((m) => m.status === "pending");

  return (
    <ManagerDashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Pending Approvals</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Review and approve medicines submitted by staff.
          </p>
        </div>

        {pending.length === 0 ? (
          <div className="bg-card rounded-xl border shadow-card p-12 text-center">
            <Check className="w-10 h-10 mx-auto mb-3 text-success opacity-60" />
            <p className="text-muted-foreground">All caught up! No pending approvals.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {pending.map((med) => (
              <div
                key={med.id}
                className="bg-card rounded-xl border shadow-card p-5 animate-fade-in"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-display font-semibold text-foreground">{med.name}</h3>
                      <Badge variant="secondary">{med.category}</Badge>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                      <div>
                        <span className="text-muted-foreground">Batch:</span>{" "}
                        <span className="font-mono text-xs text-foreground">{med.batch}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Qty:</span>{" "}
                        <span className="text-foreground font-medium">{med.quantity}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Expiry:</span>{" "}
                        <span className="text-foreground">{med.expiry}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">By:</span>{" "}
                        <span className="text-foreground">{med.submittedBy}</span>
                      </div>
                    </div>
                  </div>
                  {role === "manager" && (
                    <div className="flex gap-2 shrink-0">
                      <Button
                        variant="success"
                        size="sm"
                        onClick={() => handleAction(med.id, "approved")}
                      >
                        <Check className="w-4 h-4 mr-1" />
                        Approve
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleAction(med.id, "rejected")}
                      >
                        <X className="w-4 h-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </ManagerDashboardLayout>
  );
}
