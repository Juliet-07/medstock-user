import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "@/lib/axiosInstance";
import { formatDate } from "@/lib/utils";
import { ArrowDownLeft, ArrowUpRight, Package, RefreshCw } from "lucide-react";

interface StockMovement {
  id: string;
  movementType: "IN" | "OUT";
  quantity: number;
  createdAt: string;
  note?: string;
  performedBy?: {
    firstName?: string;
    lastName?: string;
  };
}

interface StockMovementsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  medicineId: string | null;
  medicineName: string;
  /** The base API path, e.g. "/staff" or "/manager" */
  basePath: string;
}

export default function StockMovementsDialog({
  open,
  onOpenChange,
  medicineId,
  medicineName,
  basePath,
}: StockMovementsDialogProps) {
  const { data: movements = [], isLoading, isError, refetch } = useQuery({
    queryKey: ["stock-movements", medicineId, basePath],
    queryFn: async () => {
      const res = await axiosInstance.get(`${basePath}/stock-movements`, {
        params: { medicine_id: medicineId },
      });
      return res.data;
    },
    enabled: open && !!medicineId,
    staleTime: 30 * 1000,
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="font-display">Stock Movements</DialogTitle>
          <DialogDescription>{medicineName}</DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto -mx-6 px-6">
          {isLoading ? (
            <p className="text-sm text-muted-foreground text-center py-8">Loading movements...</p>
          ) : isError ? (
            <div className="text-center py-8 space-y-3">
              <p className="text-sm text-destructive">Failed to load movements.</p>
              <Button variant="outline" size="sm" onClick={() => refetch()}>
                <RefreshCw className="w-3 h-3 mr-1" /> Retry
              </Button>
            </div>
          ) : movements.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Package className="w-8 h-8 mx-auto mb-2 opacity-40" />
              <p className="text-sm">No stock movements recorded yet.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {movements.map((m: StockMovement) => {
                const isIn = m.movementType === "IN";
                return (
                  <div
                    key={m.id}
                    className="flex items-start gap-3 p-3 rounded-lg border bg-muted/10 hover:bg-muted/20 transition-colors"
                  >
                    <div
                      className={`mt-0.5 w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                        isIn
                          ? "bg-success/10 text-success"
                          : "bg-destructive/10 text-destructive"
                      }`}
                    >
                      {isIn ? (
                        <ArrowDownLeft className="w-4 h-4" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge
                          variant={isIn ? "default" : "destructive"}
                          className="text-xs"
                        >
                          {isIn ? "Stock In" : "Stock Out"}
                        </Badge>
                        <span className="font-semibold text-sm text-foreground">
                          {isIn ? "+" : "-"}{m.quantity} units
                        </span>
                      </div>
                      {m.note && (
                        <p className="text-xs text-muted-foreground mt-1 truncate">{m.note}</p>
                      )}
                      <div className="flex items-center gap-2 mt-1.5 text-xs text-muted-foreground">
                        <span>{formatDate(m.createdAt)}</span>
                        {m.performedBy && (
                          <>
                            <span>•</span>
                            <span>
                              {m.performedBy.firstName} {m.performedBy.lastName}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
