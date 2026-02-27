import { useState } from "react";
import ManagerDashboardLayout from "@/components/layout/ManagerDashboardLayout";
import axiosInstance from "@/lib/axiosInstance";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, ArrowUpDown, Package, Pill, History } from "lucide-react";
import { formatDate } from "@/lib/utils";
import StockMovementsDialog from "@/components/inventory/StockMovementsDialog";

interface Medicine {
  id: string;
  name: string;
  genericName?: string;
  category: string;
  batchNumber: string;
  currentStock: number;
  unitPrice: number;
  expiryDate: string;
  manufacturer?: string;
  status: string;
}

export default function ManagerMedicines() {
  const [search, setSearch] = useState("");
  const [movementsDialog, setMovementsDialog] = useState<{ open: boolean; medicine: Medicine | null }>({ open: false, medicine: null });

  const { data: medicines = [], isLoading, isError, refetch } = useQuery({
    queryKey: ["manager-medicines"],
    queryFn: async () => {
      const res = await axiosInstance.get("/manager/medicines");
      return res.data;
    },
    staleTime: 5 * 60 * 1000,
  });

  const filtered = medicines.filter(
    (m: Medicine) =>
      m.name?.toLowerCase().includes(search.toLowerCase()) ||
      m.category?.toLowerCase().includes(search.toLowerCase()) ||
      m.batchNumber?.toLowerCase().includes(search.toLowerCase())
  );

  const getStockBadge = (stock: number) => {
    if (stock === 0) return <Badge variant="destructive">Out of Stock</Badge>;
    if (stock < 15) return <Badge className="bg-warning/10 text-warning border-warning/20">Low Stock</Badge>;
    return <Badge className="bg-success/10 text-success border-success/20">In Stock</Badge>;
  };

  return (
    <ManagerDashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">Medicines Inventory</h1>
            <p className="text-muted-foreground text-sm mt-1">View all approved medicines and stock levels</p>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Pill className="w-4 h-4" />
            <span>{medicines.length} total medicines</span>
          </div>
        </div>

        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by name, category, or batch..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Total", value: medicines.length, color: "text-foreground" },
            { label: "In Stock", value: medicines.filter((m: Medicine) => m.currentStock >= 15).length, color: "text-success" },
            { label: "Low Stock", value: medicines.filter((m: Medicine) => m.currentStock > 0 && m.currentStock < 15).length, color: "text-warning" },
            { label: "Out of Stock", value: medicines.filter((m: Medicine) => m.currentStock === 0).length, color: "text-destructive" },
          ].map((s) => (
            <div key={s.label} className="bg-card rounded-xl border shadow-card p-4 text-center">
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="bg-card rounded-xl border shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            {isLoading ? (
              <p className="text-sm text-muted-foreground text-center py-12">Loading medicines...</p>
            ) : isError ? (
              <div className="text-center py-12 space-y-3">
                <p className="text-sm text-destructive">Failed to load medicines.</p>
                <Button variant="outline" size="sm" onClick={() => refetch()}>Retry</Button>
              </div>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/30">
                    <th className="text-left p-4 font-medium text-muted-foreground">Medicine</th>
                    <th className="text-left p-4 font-medium text-muted-foreground hidden sm:table-cell">Category</th>
                    <th className="text-left p-4 font-medium text-muted-foreground hidden md:table-cell">Batch</th>
                    <th className="text-left p-4 font-medium text-muted-foreground">
                      <span className="inline-flex items-center gap-1">Stock <ArrowUpDown className="w-3 h-3" /></span>
                    </th>
                    <th className="text-left p-4 font-medium text-muted-foreground hidden sm:table-cell">Price</th>
                    <th className="text-left p-4 font-medium text-muted-foreground hidden lg:table-cell">Manufacturer</th>
                    <th className="text-left p-4 font-medium text-muted-foreground hidden md:table-cell">Expiry</th>
                     <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                     <th className="text-left p-4 font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((med: Medicine) => (
                    <tr key={med.id} className="border-b last:border-0 hover:bg-muted/20 transition-colors">
                      <td className="p-4">
                        <p className="font-medium text-foreground">{med.name}</p>
                        {med.genericName && <p className="text-xs text-muted-foreground">{med.genericName}</p>}
                      </td>
                      <td className="p-4 hidden sm:table-cell">
                        <Badge variant="secondary">{med.category}</Badge>
                      </td>
                      <td className="p-4 text-muted-foreground font-mono text-xs hidden md:table-cell">{med.batchNumber}</td>
                      <td className="p-4">
                        <span className={med.currentStock < 15 ? (med.currentStock === 0 ? "text-destructive" : "text-warning") + " font-semibold" : "text-foreground"}>
                          {med.currentStock}
                        </span>
                      </td>
                      <td className="p-4 text-muted-foreground hidden sm:table-cell">
                        ₦{med.unitPrice?.toLocaleString() ?? "—"}
                      </td>
                      <td className="p-4 text-muted-foreground text-xs hidden lg:table-cell">{med.manufacturer || "—"}</td>
                      <td className="p-4 text-muted-foreground hidden md:table-cell">{formatDate(med.expiryDate)}</td>
                      <td className="p-4">{getStockBadge(med.currentStock)}</td>
                      <td className="p-4">
                        <Button variant="ghost" size="sm" onClick={() => setMovementsDialog({ open: true, medicine: med })}>
                          <History className="w-3.5 h-3.5 mr-1" /> Movements
                        </Button>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={9} className="p-12 text-center text-muted-foreground">
                        <Package className="w-8 h-8 mx-auto mb-2 opacity-40" />
                        No medicines found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
      {/* Stock Movements Dialog */}
      <StockMovementsDialog
        open={movementsDialog.open}
        onOpenChange={(open) => setMovementsDialog((s) => ({ ...s, open }))}
        medicineId={movementsDialog.medicine?.id ?? null}
        medicineName={movementsDialog.medicine?.name ?? ""}
        basePath="/manager"
      />
    </ManagerDashboardLayout>
  );
}
