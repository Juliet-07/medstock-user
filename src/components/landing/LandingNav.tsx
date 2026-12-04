import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export default function LandingNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        // Always a solid background, so the menu stays readable over light sections.
        "fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink transition-shadow duration-300",
        scrolled && "shadow-lg shadow-black/20",
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-12"
      >
        <a
          href="#top"
          aria-label="MedStock AI, back to the top"
          className="flex items-center"
        >
          <img
            src="/logo-light.png"
            alt="MedStock AI"
            width={158}
            height={34}
            className="h-8 w-auto"
          />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-white/75 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <Button
            variant="ghost"
            asChild
            className="text-white hover:bg-white/10 hover:text-white"
          >
            <Link to="/login">Log in</Link>
          </Button>
          <Button variant="warning" asChild className="font-semibold">
            <Link to="/signup">Start free trial</Link>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10 hover:text-white md:hidden"
              aria-label="Open menu"
            >
              <Menu className="!size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-72 border-white/10 bg-ink text-white"
          >
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <ul className="mt-10 space-y-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <SheetClose asChild>
                    <a
                      href={l.href}
                      className="block rounded-md px-3 py-3 text-lg text-white/85 hover:bg-white/10"
                    >
                      {l.label}
                    </a>
                  </SheetClose>
                </li>
              ))}
            </ul>
            <div className="mt-8 space-y-3 border-t border-white/10 pt-6">
              <Button
                variant="warning"
                asChild
                className="w-full font-semibold"
              >
                <Link to="/signup">Start free trial</Link>
              </Button>
              <Button
                variant="outline"
                asChild
                className="w-full border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <Link to="/login">Log in</Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
}
