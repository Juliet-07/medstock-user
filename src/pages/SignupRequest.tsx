import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Pill, ArrowLeft, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function SignupRequest() {
  const apiURL = import.meta.env.VITE_REACT_APP_BASE_URL;
  const { toast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const initialValues = {
    firstName: "",
    lastName: "",
    email: "",
    pharmacyName: "",
    pharmacyLocation: "",
    pharmacyContactEmail: "",
    pharmacyContactPhone: "",
  };

  const [register, setRegister] = useState(initialValues);
  const { firstName, lastName, email, pharmacyName, pharmacyContactEmail, pharmacyContactPhone, pharmacyLocation } = register;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setRegister((prev) => ({ ...prev, [name]: value }));
  };

  const handleSendRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    axios
      .post(`${apiURL}/auth/manager/register`, register)
      .then((response) => {
        if (response.status === 201) {
          toast({
            variant: "default",
            title: "Registration Successful!",
            description: "Your request has been sent, waiting for approval.",
          });
          setRegister(initialValues);
          setSubmitted(true);
        }
      })
      .catch((error) => {
        console.error(error);
        toast({
          variant: "destructive",
          title: "Registration Failed",
          description: "There was an error submitting your request. Please try again.",
        });
      })
      .finally(() => {
        setLoading(false);
      });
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
          <h1 className="font-display text-4xl font-extrabold mb-4">Join MedStock AI</h1>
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

          <h2 className="font-display text-2xl font-bold text-foreground mb-2">Manager Registration</h2>
          <p className="text-muted-foreground text-sm mb-8">
            Fill in your pharmacy and manager details below.
          </p>

          {/* ✅ Using native onSubmit — no react-hook-form wrapper */}
          <form onSubmit={handleSendRequest} className="space-y-6">
            <div>
              <h3 className="font-display font-semibold text-sm text-foreground mb-3">Pharmacy Details</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="pharmacyName">Pharmacy Name *</Label>
                  <Input id="pharmacyName" placeholder="PharmaCare Plus" name="pharmacyName" value={pharmacyName} onChange={handleChange} required />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="pharmacyContactEmail">Contact Email *</Label>
                    <Input id="pharmacyContactEmail" type="email" placeholder="info@pharmacy.com" name="pharmacyContactEmail" value={pharmacyContactEmail} onChange={handleChange} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pharmacyContactPhone">Contact Phone *</Label>
                    <Input id="pharmacyContactPhone" type="tel" placeholder="+1 234 567 890" name="pharmacyContactPhone" value={pharmacyContactPhone} onChange={handleChange} required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pharmacyLocation">Location *</Label>
                  <Input id="pharmacyLocation" placeholder="123 Medical Ave, City" name="pharmacyLocation" value={pharmacyLocation} onChange={handleChange} required />
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="font-display font-semibold text-sm text-foreground mb-3">Manager Details</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label> {/* ✅ fixed duplicate id */}
                    <Input id="firstName" placeholder="Jane" name="firstName" value={firstName} onChange={handleChange} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label> {/* ✅ fixed duplicate id */}
                    <Input id="lastName" placeholder="Smith" name="lastName" value={lastName} onChange={handleChange} required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" type="email" placeholder="jane@pharmacy.com" name="email" value={email} onChange={handleChange} required />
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