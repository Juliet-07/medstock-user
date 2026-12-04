import { Link } from "react-router-dom";
import { FaArchive } from "react-icons/fa";
import { CONTACT_EMAIL } from "./plans";

export default function LandingFooter() {
  return (
    <footer className="bg-[hsl(204_58%_9%)] text-white/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-12">
        <div>
          <div className="flex items-center gap-2.5 text-white">
            <FaArchive size={22} aria-hidden />
            <span className="font-landing text-lg font-bold tracking-tight">
              MedStock AI
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Pharmacy inventory software, built in Kigali for pharmacies and
            clinics.
          </p>
        </div>

        <nav aria-label="Product">
          <h2 className="text-sm font-semibold text-white">Product</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a href="#features" className="hover:text-white">
                Features
              </a>
            </li>
            <li>
              <a href="#how-it-works" className="hover:text-white">
                How it works
              </a>
            </li>
            <li>
              <a href="#pricing" className="hover:text-white">
                Pricing
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-white">
                FAQ
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Account">
          <h2 className="text-sm font-semibold text-white">Account</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/login" className="hover:text-white">
                Log in
              </Link>
            </li>
            <li>
              <Link to="/signup" className="hover:text-white">
                Start free trial
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-white">Contact</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">
                {CONTACT_EMAIL}
              </a>
            </li>
            <li>Kigali, Rwanda</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-6 text-center text-xs text-white/50">
        © 2026 MedStock AI. All rights reserved.
      </div>
    </footer>
  );
}
