import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Pill, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function SignupRequest() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="max-w-md text-center animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-success" />
          </div>
          <h2 className="font-display text-2xl font-bold text-foreground mb-3">Request submitted!</h2>
          <p className="text-muted-foreground mb-8">
            Your pharmacy access request has been submitted and is awaiting approval. We'll notify you via email once it's reviewed.
          </p>
          <Button variant="outline" asChild>
            <Link to="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to home
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 gradient-hero items-center justify-center p-12">
        <div className="max-w-md text-primary-foreground">
          <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-8">
            <Pill className="w-7 h-7 text-primary-foreground" />
          </div>
          <h1 className="font-display text-4xl font-extrabold mb-4">
            Join MedStock AI
          </h1>
          <p className="text-primary-foreground/60 text-lg">
            Submit your pharmacy details to get started. Our team will review and approve your request.
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>

          <h2 className="font-display text-2xl font-bold text-foreground mb-2">Request Access</h2>
          <p className="text-muted-foreground text-sm mb-8">
            Fill in your pharmacy and manager details below.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <h3 className="font-display font-semibold text-sm text-foreground mb-3">Pharmacy Details</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="pharmacyName">Pharmacy Name *</Label>
                  <Input id="pharmacyName" placeholder="PharmaCare Plus" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location *</Label>
                  <Input id="location" placeholder="123 Medical Ave, City" required />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="contactEmail">Contact Email *</Label>
                    <Input id="contactEmail" type="email" placeholder="info@pharmacy.com" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactPhone">Contact Phone *</Label>
                    <Input id="contactPhone" type="tel" placeholder="+1 234 567 890" required />
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="font-display font-semibold text-sm text-foreground mb-3">Manager Details</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="managerName">Full Name *</Label>
                  <Input id="managerName" placeholder="Jane Smith" required />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="managerEmail">Email *</Label>
                    <Input id="managerEmail" type="email" placeholder="jane@pharmacy.com" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="managerPhone">Phone *</Label>
                    <Input id="managerPhone" type="tel" placeholder="+1 234 567 890" required />
                  </div>
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full" size="lg" disabled={loading}>
              {loading ? "Submitting..." : "Submit Request"}
            </Button>
          </form>

          <p className="text-sm text-muted-foreground text-center mt-6">
            Already have access?{" "}
            <Link to="/login" className="text-primary font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
