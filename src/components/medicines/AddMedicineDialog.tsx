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
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface AddMedicineDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function AddMedicineDialog({ open, onOpenChange }: AddMedicineDialogProps) {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast({
        title: "Medicine submitted",
        description: "Your medicine has been submitted for manager approval.",
      });
      setLoading(false);
      onOpenChange(false);
    }, 600);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display">Add Medicine</DialogTitle>
          <DialogDescription>
            Submit a new medicine for manager review and approval.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-2">
            <Label htmlFor="medName">Medicine Name *</Label>
            <Input id="medName" placeholder="Amoxicillin 500mg" required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="medCategory">Category *</Label>
              <Input id="medCategory" placeholder="Antibiotic" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="medBatch">Batch Number *</Label>
              <Input id="medBatch" placeholder="AMX-2026-001" required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="medQty">Quantity *</Label>
              <Input id="medQty" type="number" placeholder="100" min="1" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="medExpiry">Expiry Date *</Label>
              <Input id="medExpiry" type="date" required />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Submitting..." : "Submit for Approval"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
