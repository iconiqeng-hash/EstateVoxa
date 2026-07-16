import { BrandLogo } from "@/components/brand-logo";
import { siteConfig } from "@/lib/config";

const footerLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-12">
      <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <BrandLogo className="h-9" />
            <p className="mt-3 max-w-xs text-sm text-slate-600">
              {siteConfig.tagline}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-2">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-600 transition-colors hover:text-brand"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-slate-100 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} EstateVoxa CRM. All rights reserved.
          </p>
          <p className="text-sm text-slate-500">
            Powered by{" "}
            <a
              href="https://www.iconiqeng.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-600 transition-colors hover:text-brand"
            >
              www.iconiqeng.in
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
