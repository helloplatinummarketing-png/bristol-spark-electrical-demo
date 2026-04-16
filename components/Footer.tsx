import { Zap, Phone, Mail, MapPin } from "lucide-react";

const serviceLinks = [
  "Consumer Unit Upgrades",
  "EV Charger Installation",
  "Fault Finding",
  "Emergency Electrical",
  "Commercial Electrical",
  "Solar Panel Wiring",
];

const navLinks = [
  { label: "About", href: "#" },
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-amber-400 fill-amber-400" />
              <span
                className="text-white font-bold text-base"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Bristol Spark Electrical
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Bristol's Most Trusted Electrician — Available 24/7. NICEIC
              approved, Part P certified, 12 years experience.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4
                className="text-white font-semibold text-sm mb-3"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Services
              </h4>
              <ul className="space-y-2">
                {serviceLinks.map((s) => (
                  <li key={s}>
                    <a
                      href="#services"
                      className="text-gray-500 hover:text-amber-400 text-xs transition-colors"
                    >
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4
                className="text-white font-semibold text-sm mb-3"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Navigate
              </h4>
              <ul className="space-y-2">
                {navLinks.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-gray-500 hover:text-amber-400 text-xs transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-white font-semibold text-sm mb-3"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:01170000000"
                  className="flex items-center gap-2 text-gray-400 hover:text-amber-400 text-sm transition-colors"
                >
                  <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  0117 000 0000
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@bristolsparkelectrical.co.uk"
                  className="flex items-center gap-2 text-gray-400 hover:text-amber-400 text-sm transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                  hello@bristolsparkelectrical.co.uk
                </a>
              </li>
              <li className="flex items-center gap-2 text-gray-500 text-sm">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0" />
                Bristol, UK
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-gray-600 text-xs">
            &copy; 2026 Bristol Spark Electrical. All rights reserved.
          </p>
          <p className="text-gray-700 text-xs">
            Website by{" "}
            <a
              href="https://platinummarketingagency.co.uk"
              className="hover:text-gray-500 transition-colors"
            >
              Platinum Marketing Agency
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
