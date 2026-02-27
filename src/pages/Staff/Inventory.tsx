import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import DashboardLayout from "@/components/layout/StaffDashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, ArrowUpDown, Package } from "lucide-react";
import AddMedicineDialog from "@/components/medicines/AddMedicineDialog";
import StockDialog from "@/components/inventory/StockDialog";

const mockMedicines = [
  { id: 1, name: "Paracetamol 500mg", category: "Analgesic", batch: "PAR-2026-012", quantity: 245, expiry: "2027-06-15", status: "approved" },
  { id: 2, name: "Amoxicillin 500mg", category: "Antibiotic", batch: "AMX-2026-001", quantity: 120, expiry: "2027-03-20", status: "approved" },
  { id: 3, name: "Omeprazole 20mg", category: "Antacid", batch: "OMP-2026-005", quantity: 12, expiry: "2027-01-10", status: "approved" },
  { id: 4, name: "Metformin 850mg", category: "Antidiabetic", batch: "MET-2026-008", quantity: 340, expiry: "2027-09-01", status: "approved" },
  { id: 5, name: "Cetirizine 10mg", category: "Antihistamine", batch: "CET-2026-003", quantity: 89, expiry: "2026-03-12", status: "approved" },
  { id: 6, name: "Salbutamol Inhaler", category: "Bronchodilator", batch: "SAL-2026-007", quantity: 3, expiry: "2027-05-22", status: "approved" },
];

export default function Inventory() {
  const [searchParams] = useSearchParams();
  const role = (searchParams.get("role") as "staff" | "manager") || "staff";
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [stockDialog, setStockDialog] = useState<{
    open: boolean;
    type: "in" | "out";
    medicine: (typeof mockMedicines)[0] | null;
  }>({ open: false, type: "in", medicine: null });

  const filtered = mockMedicines.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.category.toLowerCase().includes(search.toLowerCase())
  );

  const openStock = (med: (typeof mockMedicines)[0], type: "in" | "out") => {
    setStockDialog({ open: true, type, medicine: med });
  };

  return (
    <DashboardLayout role={role}>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">Inventory</h1>
            <p className="text-muted-foreground text-sm mt-1">Approved medicines in stock</p>
          </div>
          <Button onClick={() => setDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Medicine
          </Button>
        </div>

        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search medicines..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="bg-card rounded-xl border shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/30">
                  <th className="text-left p-4 font-medium text-muted-foreground">Medicine</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Category</th>
                  <th className="text-left p-4 font-medium text-muted-foreground hidden sm:table-cell">Batch</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">
                    <span className="inline-flex items-center gap-1">Qty <ArrowUpDown className="w-3 h-3" /></span>
                  </th>
                  <th className="text-left p-4 font-medium text-muted-foreground hidden md:table-cell">Expiry</th>
                  <th className="text-left p-4 font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((med) => (
                  <tr key={med.id} className="border-b last:border-0 hover:bg-muted/20 transition-colors">
                    <td className="p-4 font-medium text-foreground">{med.name}</td>
                    <td className="p-4">
                      <Badge variant="secondary">{med.category}</Badge>
                    </td>
                    <td className="p-4 text-muted-foreground font-mono text-xs hidden sm:table-cell">{med.batch}</td>
                    <td className="p-4">
                      <span className={med.quantity < 15 ? "text-destructive font-semibold" : "text-foreground"}>
                        {med.quantity}
                      </span>
                    </td>
                    <td className="p-4 text-muted-foreground hidden md:table-cell">{med.expiry}</td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => openStock(med, "in")}>Stock In</Button>
                        <Button variant="outline" size="sm" onClick={() => openStock(med, "out")}>Stock Out</Button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-12 text-center text-muted-foreground">
                      <Package className="w-8 h-8 mx-auto mb-2 opacity-40" />
                      No medicines found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <AddMedicineDialog open={dialogOpen} onOpenChange={setDialogOpen} />
      {stockDialog.medicine && (
        <StockDialog
          open={stockDialog.open}
          onOpenChange={(open) => setStockDialog((s) => ({ ...s, open }))}
          type={stockDialog.type}
          medicineName={stockDialog.medicine.name}
          currentStock={stockDialog.medicine.quantity}
        />
      )}
    </DashboardLayout>
  );
}
