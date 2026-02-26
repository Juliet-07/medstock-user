import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface StockDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type: "in" | "out";
  medicineName: string;
  currentStock: number;
}

export default function StockDialog({ open, onOpenChange, type, medicineName, currentStock }: StockDialogProps) {
  const [quantity, setQuantity] = useState("");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const isStockIn = type === "in";
  const maxOut = currentStock;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = parseInt(quantity);
    if (!isStockIn && qty > maxOut) {
      toast({
        title: "Insufficient stock",
        description: `Only ${maxOut} units available.`,
        variant: "destructive",
      });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      toast({
        title: isStockIn ? "Stock recorded" : "Stock dispensed",
        description: `${qty} units of ${medicineName} ${isStockIn ? "added to" : "removed from"} inventory.`,
      });
      setLoading(false);
      setQuantity("");
      setReason("");
      onOpenChange(false);
    }, 600);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display">
            {isStockIn ? "Record Stock In" : "Record Stock Out"}
          </DialogTitle>
          <DialogDescription>
            {isStockIn
              ? `Add received stock for ${medicineName}.`
              : `Dispense stock for ${medicineName}. Current: ${currentStock} units.`}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-2">
            <Label htmlFor="stockMedicine">Medicine</Label>
            <Input id="stockMedicine" value={medicineName} disabled />
          </div>
          <div className="space-y-2">
            <Label htmlFor="stockQty">Quantity *</Label>
            <Input
              id="stockQty"
              type="number"
              placeholder="Enter quantity"
              min="1"
              max={!isStockIn ? maxOut : undefined}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
            />
            {!isStockIn && (
              <p className="text-xs text-muted-foreground">Available: {currentStock} units</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="stockReason">
              {isStockIn ? "Supplier / Reference" : "Reason / Patient ref"}{" "}
              <span className="text-muted-foreground">(optional)</span>
            </Label>
            <Textarea
              id="stockReason"
              placeholder={isStockIn ? "e.g. PO-2026-045 from MediSupply" : "e.g. Dispensed to patient"}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={2}
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              variant={isStockIn ? "default" : "warning"}
            >
              {loading
                ? "Processing..."
                : isStockIn
                ? "Record Stock In"
                : "Record Stock Out"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
