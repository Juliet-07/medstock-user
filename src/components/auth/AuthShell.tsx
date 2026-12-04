import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

/**
 * Shared frame for the login and sign-up pages. It uses the same ink navy, dot grid and
 * capsule motif as the landing page, so moving between them feels like one product.
 */
export default function AuthShell({
  aside,
  children,
}: {
  aside: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden bg-ink text-white lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
        <div
          aria-hidden
          className="absolute inset-0 opacity-60 [background-image:radial-gradient(circle_at_1px_1px,hsl(204_45%_45%/0.5)_1px,transparent_0)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_92%)]"
        />
        <Link
          to="/"
          aria-label="MedStock AI home"
          className="relative flex items-center"
        >
          <img
            src="/logo-light.png"
            alt="MedStock AI"
            width={176}
            height={37}
            className="h-9 w-auto"
          />
        </Link>
        <div className="relative my-12 max-w-md">{aside}</div>
        <p className="relative text-sm text-white/45">
          Built in Kigali for pharmacies and clinics.
        </p>
      </aside>

      <div className="flex min-h-screen flex-col">
        <div className="flex items-center justify-between bg-ink px-6 py-4 text-white lg:hidden">
          <Link
            to="/"
            aria-label="MedStock AI home"
            className="flex items-center"
          >
            <img
              src="/logo-light.png"
              alt="MedStock AI"
              width={150}
              height={32}
              className="h-8 w-auto"
            />
          </Link>
        </div>
        <main className="flex flex-1 items-center justify-center px-6 py-10 lg:px-12">
          <div className="w-full max-w-md">
            <Link
              to="/"
              className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" aria-hidden />
              Back to home
            </Link>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
