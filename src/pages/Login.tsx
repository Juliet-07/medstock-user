import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios"
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Pill, ArrowLeft } from "lucide-react";
import { FaArchive } from "react-icons/fa";
import { useToast } from "@/hooks/use-toast";
import { getDashboardPath } from "@/components/routes/ProtectedRoute";


export default function Login() {
  const apiURL = import.meta.env.VITE_REACT_APP_BASE_URL;
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const [loginDetails, setLoginDetails] = useState({
    email: "",
    password: "",
  });


  const { email, password } = loginDetails;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(`${apiURL}/auth/login`, loginDetails);

      const accessToken = response.data.access_token;
      const user = response.data.user;

      login(accessToken, user);
      navigate(getDashboardPath(user.role), { replace: true });
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Login failed",
        description: "Please check your credentials.",
      });
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 gradient-hero items-center justify-center p-12">
        <div className="max-w-md text-primary-foreground flex flex-col items-center justify-center text-center">
          <div className="w-14 h-14 rounded-xl bg-primary-foreground/10 flex items-center justify-center mb-8">
            <FaArchive className="w-7 h-7 text-primary-foreground" />
          </div>
          <h1 className="font-display text-4xl font-extrabold mb-4">
            Welcome back to MedStock AI
          </h1>
          <p className="text-primary-foreground/60 text-lg">
            Access your pharmacy inventory, alerts, and analytics from one powerful dashboard.
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-sm">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>

          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center">
              <FaArchive className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg text-foreground">MedStock AI</span>
          </div>

          <h2 className="font-display text-2xl font-bold text-foreground mb-2">Sign in</h2>
          <p className="text-muted-foreground text-sm mb-8">
            Enter your credentials to access your pharmacy dashboard.
          </p>

          <form onSubmit={onSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@pharmacy.com"
                value={email}
                name="email"
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                name="password"
                onChange={handleChange}
                required
              />
            </div>
            <Button type="submit" className="w-full" size="lg" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          <p className="text-sm text-muted-foreground text-center mt-6">
            Don't have account?{" "}
            <Link to="/signup" className="text-primary font-medium hover:underline">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
