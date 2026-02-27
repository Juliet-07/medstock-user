import { useState } from "react";
import axiosInstance from "@/lib/axiosInstance";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import StaffDashboardLayout from "@/components/layout/StaffDashboardLayout";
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
import { Plus, Search, ArrowUpDown, Package, History } from "lucide-react";
import StockMovementsDialog from "@/components/inventory/StockMovementsDialog";
import { useToast } from "@/hooks/use-toast";
import { formatDate } from "@/lib/utils";

interface Medicine {
  id: string;
  name: string;
  category: string;
  batchNumber: string;
  currentStock: number;
  expiryDate: string;
  status: string;
}

export default function Inventory() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");

  // --- Add Medicine Dialog state ---
  const [addDialog, setAddDialog] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const initialMedicineValues = {
    name: "",
    genericName: "",
    manufacturer: "",
    batchNumber: "",
    unit: "",
    currentStock: "",
    unitPrice: "",
    expiryDate: "",
    category: "",
    description: "",
  };
  const [medicineForm, setMedicineForm] = useState(initialMedicineValues);

  // --- Stock Dialog state ---
  const [stockDialog, setStockDialog] = useState<{
    open: boolean;
    type: "in" | "out";
    medicine: Medicine | null;
  }>({ open: false, type: "in", medicine: null });
  const [stockLoading, setStockLoading] = useState(false);
  const [stockQuantity, setStockQuantity] = useState("");
  const [stockNote, setStockNote] = useState("");

  // --- Movements Dialog state ---
  const [movementsDialog, setMovementsDialog] = useState<{ open: boolean; medicine: Medicine | null }>({ open: false, medicine: null });

  // --- Fetch medicines ---
  const getMedicines = async () => {
    const response = await axiosInstance.get("/staff/medicines");
    return response.data;
  };

  const {
    data: medicines = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["staff-medicines"],
    queryFn: getMedicines,
    staleTime: 5 * 60 * 1000,
  });

  const filtered = medicines.filter(
    (m: Medicine) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.category.toLowerCase().includes(search.toLowerCase())
  );

  // --- Create medicine ---
  const handleMedicineChange = (e) => {
    const { name, value } = e.target;
    setMedicineForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddMedicine = (e: React.FormEvent) => {
    e.preventDefault();
    setAddLoading(true);

    axiosInstance
      .post("/staff/medicines/submit", {
        ...medicineForm,
        currentStock: Number(medicineForm.currentStock),
        unitPrice: Number(medicineForm.unitPrice),
      })
      .then((response) => {
        if (response.status === 201) {
          toast({
            title: "Medicine submitted",
            description: "Your submission is pending manager approval.",
          });
          setMedicineForm(initialMedicineValues);
          setAddDialog(false);
          refetch();
        }
      })
      .catch((error) => {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Submission Failed",
          description: "There was an error submitting the medicine. Please try again.",
        });
      })
      .finally(() => setAddLoading(false));
  };

  // --- Record stock movement ---
  const openStock = (med: Medicine, type: "in" | "out") => {
    setStockQuantity("");
    setStockNote("");
    setStockDialog({ open: true, type, medicine: med });
  };

  const handleStockMovement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stockDialog.medicine) return;
    setStockLoading(true);

    axiosInstance
      .post("/staff/stock-movements", {
        medicine_id: stockDialog.medicine.id,
        movementType: stockDialog.type === "in" ? "IN" : "OUT",
        quantity: Number(stockQuantity),
        // note: stockNote,
      })
      .then((response) => {
        if (response.status === 201) {
          toast({
            title: `Stock ${stockDialog.type === "in" ? "In" : "Out"} recorded`,
            description: `${stockQuantity} units updated for ${stockDialog.medicine?.name}.`,
          });
          setStockDialog({ open: false, type: "in", medicine: null });
          refetch();
        }
      })
      .catch((error) => {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Stock Update Failed",
          description: "There was an error recording the stock movement. Please try again.",
        });
      })
      .finally(() => setStockLoading(false));
  };

  return (
    <StaffDashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">Inventory</h1>
            <p className="text-muted-foreground text-sm mt-1">Approved medicines in stock</p>
          </div>
          <Button onClick={() => setAddDialog(true)}>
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
                  {filtered.map((med: Medicine) => (
                    <tr key={med.id} className="border-b last:border-0 hover:bg-muted/20 transition-colors">
                      <td className="p-4 font-medium text-foreground">{med.name}</td>
                      <td className="p-4">
                        <Badge variant="secondary">{med.category}</Badge>
                      </td>
                      <td className="p-4 text-muted-foreground font-mono text-xs hidden sm:table-cell">{med.batchNumber}</td>
                      <td className="p-4">
                        <span className={med.currentStock < 15 ? "text-destructive font-semibold" : "text-foreground"}>
                          {med.currentStock}
                        </span>
                      </td>
                      <td className="p-4 text-muted-foreground hidden md:table-cell">
                        {formatDate(med.expiryDate)}
                      </td>
                      <td className="p-4">
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => openStock(med, "in")}>Stock In</Button>
                          <Button variant="outline" size="sm" onClick={() => openStock(med, "out")}>Stock Out</Button>
                          <Button variant="ghost" size="sm" onClick={() => setMovementsDialog({ open: true, medicine: med })}>
                            <History className="w-3.5 h-3.5" />
                          </Button>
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
            )}
          </div>
        </div>
      </div>

      {/* Add Medicine Dialog */}
      <Dialog open={addDialog} onOpenChange={setAddDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">Add Medicine</DialogTitle>
            <DialogDescription>Submit a new medicine for manager approval.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddMedicine} className="space-y-4 mt-2">
            <div className="space-y-2">
              <Label htmlFor="name">Medicine Name *</Label>
              <Input id="name" name="name" placeholder="Paracetamol" value={medicineForm.name} onChange={handleMedicineChange} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="manufacturer">Manufacturer *</Label>
              <Input id="manufacturer" name="manufacturer" placeholder="Emzor Pharmaceuticals" value={medicineForm.manufacturer} onChange={handleMedicineChange} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="batchNumber">Batch Number *</Label>
              <Input id="batchNumber" name="batchNumber" placeholder="EMZ-PARA-2401" value={medicineForm.batchNumber} onChange={handleMedicineChange} required />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="unit">Unit *</Label>
                <Input id="unit" name="unit" placeholder="tablet" value={medicineForm.unit} onChange={handleMedicineChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Input id="category" name="category" placeholder="Analgesic" value={medicineForm.category} onChange={handleMedicineChange} required />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label htmlFor="currentstock">Current Stock *</Label>
                <Input id="currentstock" name="currentStock" type="number" min="0" placeholder="250" value={medicineForm.currentStock} onChange={handleMedicineChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Price *</Label>
                <Input id="price" name="unitPrice" type="number" min="0" placeholder="120" value={medicineForm.unitPrice} onChange={handleMedicineChange} required />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="expirydate">Expiry Date *</Label>
              <Input id="expirydate" name="expiryDate" type="date" value={medicineForm.expiryDate} onChange={handleMedicineChange} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input id="description" name="description" placeholder="Used for relief of mild to moderate pain..." value={medicineForm.description} onChange={handleMedicineChange} />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="outline" onClick={() => setAddDialog(false)}>Cancel</Button>
              <Button type="submit" disabled={addLoading}>
                {addLoading ? "Submitting..." : "Submit"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Stock In / Out Dialog */}
      <Dialog open={stockDialog.open} onOpenChange={(open) => setStockDialog((s) => ({ ...s, open }))}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle className="font-display">
              Stock {stockDialog.type === "in" ? "In" : "Out"}
            </DialogTitle>
            <DialogDescription>
              {stockDialog.medicine?.name} — Current stock: {stockDialog.medicine?.currentStock}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleStockMovement} className="space-y-4 mt-2">
            <div className="space-y-2">
              <Label htmlFor="stockQuantity">Quantity *</Label>
              <Input
                id="stockQuantity"
                type="number"
                min="1"
                placeholder="Enter quantity"
                value={stockQuantity}
                onChange={(e) => setStockQuantity(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="stockNote">Note (optional)</Label>
              <Input
                id="stockNote"
                placeholder="Reason or reference..."
                value={stockNote}
                onChange={(e) => setStockNote(e.target.value)}
              />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="outline" onClick={() => setStockDialog({ open: false, type: "in", medicine: null })}>
                Cancel
              </Button>
              <Button type="submit" disabled={stockLoading}>
                {stockLoading ? "Saving..." : `Record Stock ${stockDialog.type === "in" ? "In" : "Out"}`}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
      {/* Stock Movements Dialog */}
      <StockMovementsDialog
        open={movementsDialog.open}
        onOpenChange={(open) => setMovementsDialog((s) => ({ ...s, open }))}
        medicineId={movementsDialog.medicine?.id ?? null}
        medicineName={movementsDialog.medicine?.name ?? ""}
        basePath="/staff"
      />
    </StaffDashboardLayout>
  );
}