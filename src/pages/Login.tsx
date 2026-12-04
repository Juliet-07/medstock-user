import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getDashboardPath } from "@/components/routes/ProtectedRoute";
import AuthShell from "@/components/auth/AuthShell";
import ShelfCheck from "@/components/auth/ShelfCheck";
import { parseApiError } from "@/lib/apiError";

export default function Login() {
  const apiURL = import.meta.env.VITE_REACT_APP_BASE_URL;
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { data } = await axios.post(`${apiURL}/auth/login`, form);
      login(data.access_token, data.user, data.subscription ?? null);
      navigate(getDashboardPath(data.user.role), { replace: true });
    } catch (err) {
      const { message, code, status } = parseApiError(err);
      // A wrong password and an ended subscription need different words.
      setError(
        code === "SUBSCRIPTION_EXPIRED"
          ? message
          : status === 401
            ? "That email and password do not match. Check them and try again."
            : message,
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell aside={<ShelfCheck />}>
      <h2 className="font-landing text-3xl font-extrabold tracking-tight">
        Sign in
      </h2>
      <p className="mb-8 mt-2 text-muted-foreground">
        Use the email and password for your pharmacy account.
      </p>

      <form onSubmit={onSubmit} className="space-y-5" noValidate>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@pharmacy.com"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              className="pr-11"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {showPassword ? (
                <EyeOff className="size-4" aria-hidden />
              ) : (
                <Eye className="size-4" aria-hidden />
              )}
            </button>
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
          >
            {error}
          </p>
        )}

        <Button
          type="submit"
          variant="warning"
          size="lg"
          className="w-full font-semibold"
          disabled={loading}
        >
          {loading ? "Signing in…" : "Sign in"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        New to MedStock AI?{" "}
        <Link to="/signup" className="font-medium text-primary hover:underline">
          Start your free trial
        </Link>
      </p>
    </AuthShell>
  );
}
