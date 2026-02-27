import { useState } from "react";
import ManagerDashboardLayout from "@/components/layout/ManagerDashboardLayout";
import axiosInstance from "@/lib/axiosInstance";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, ArrowDownUp, ArrowUpCircle, ArrowDownCircle, Package } from "lucide-react";
import { formatDate } from "@/lib/utils";

interface StockMovement {
  id: string;
  medicineName: string;
  batchNumber: string;
  movementType: "IN" | "OUT";
  quantity: number;
  performedBy: string;
  note?: string;
  createdAt: string;
}

export default function StockMovements() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<"ALL" | "IN" | "OUT">("ALL");

  const { data: movements = [], isLoading, isError, refetch } = useQuery({
    queryKey: ["manager-stock-movements"],
    queryFn: async () => {
      const res = await axiosInstance.get("/manager/stock-movements");
      return res.data;
    },
    staleTime: 5 * 60 * 1000,
  });

  const filtered = movements.filter((m: StockMovement) => {
    const matchesSearch =
      m.medicineName?.toLowerCase().includes(search.toLowerCase()) ||
      m.batchNumber?.toLowerCase().includes(search.toLowerCase()) ||
      m.performedBy?.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === "ALL" || m.movementType === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <ManagerDashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Stock Movements</h1>
          <p className="text-muted-foreground text-sm mt-1">Track all stock in and stock out activity</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by medicine, batch, or staff..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            {(["ALL", "IN", "OUT"] as const).map((t) => (
              <Button
                key={t}
                variant={typeFilter === t ? "default" : "outline"}
                size="sm"
                onClick={() => setTypeFilter(t)}
              >
                {t === "ALL" && <ArrowDownUp className="w-3.5 h-3.5 mr-1.5" />}
                {t === "IN" && <ArrowUpCircle className="w-3.5 h-3.5 mr-1.5" />}
                {t === "OUT" && <ArrowDownCircle className="w-3.5 h-3.5 mr-1.5" />}
                {t === "ALL" ? "All" : `Stock ${t}`}
              </Button>
            ))}
          </div>
        </div>

        <div className="bg-card rounded-xl border shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            {isLoading ? (
              <p className="text-sm text-muted-foreground text-center py-12">Loading movements...</p>
            ) : isError ? (
              <div className="text-center py-12 space-y-3">
                <p className="text-sm text-destructive">Failed to load stock movements.</p>
                <Button variant="outline" size="sm" onClick={() => refetch()}>Retry</Button>
              </div>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/30">
                    <th className="text-left p-4 font-medium text-muted-foreground">Medicine</th>
                    <th className="text-left p-4 font-medium text-muted-foreground hidden sm:table-cell">Batch</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Type</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Qty</th>
                    <th className="text-left p-4 font-medium text-muted-foreground hidden md:table-cell">By</th>
                    <th className="text-left p-4 font-medium text-muted-foreground hidden lg:table-cell">Note</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((m: StockMovement) => (
                    <tr key={m.id} className="border-b last:border-0 hover:bg-muted/20 transition-colors">
                      <td className="p-4 font-medium text-foreground">{m.medicineName}</td>
                      <td className="p-4 text-muted-foreground font-mono text-xs hidden sm:table-cell">{m.batchNumber}</td>
                      <td className="p-4">
                        <Badge
                          variant={m.movementType === "IN" ? "default" : "secondary"}
                          className={m.movementType === "IN" ? "bg-success/10 text-success border-success/20" : "bg-destructive/10 text-destructive border-destructive/20"}
                        >
                          {m.movementType === "IN" ? (
                            <ArrowUpCircle className="w-3 h-3 mr-1" />
                          ) : (
                            <ArrowDownCircle className="w-3 h-3 mr-1" />
                          )}
                          {m.movementType}
                        </Badge>
                      </td>
                      <td className="p-4">
                        <span className={m.movementType === "IN" ? "text-success font-semibold" : "text-destructive font-semibold"}>
                          {m.movementType === "IN" ? "+" : "-"}{m.quantity}
                        </span>
                      </td>
                      <td className="p-4 text-muted-foreground hidden md:table-cell">{m.performedBy}</td>
                      <td className="p-4 text-muted-foreground text-xs hidden lg:table-cell max-w-[200px] truncate">{m.note || "—"}</td>
                      <td className="p-4 text-muted-foreground text-xs">{formatDate(m.createdAt)}</td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={7} className="p-12 text-center text-muted-foreground">
                        <Package className="w-8 h-8 mx-auto mb-2 opacity-40" />
                        No stock movements found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </ManagerDashboardLayout>
  );
}
