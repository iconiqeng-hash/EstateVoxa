"use client";

import { useState } from "react";
import { Building2, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { crmPath } from "@/lib/config";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#pricing", label: "Pricing" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-white/80 backdrop-blur-xl">
      <div className="flex h-16 w-full items-center justify-between px-6 sm:px-8 lg:px-12 xl:px-16">
        <a href="#" className="flex items-center gap-2.5 font-semibold text-brand-dark">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white shadow-md shadow-brand/30">
            <Building2 className="h-5 w-5" />
          </span>
          <span className="text-lg tracking-tight text-slate-900">EstateVoxa</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-brand"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" asChild>
            <a href={crmPath("/login")}>Log in</a>
          </Button>
          <Button asChild>
            <a href={crmPath("/signup")}>Start Free Trial</a>
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div className={cn("border-t bg-white px-4 pb-4 md:hidden", open ? "block" : "hidden")}>
        <nav className="flex flex-col gap-1 pt-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="mt-3 flex flex-col gap-2 border-t pt-3">
            <Button variant="outline" asChild className="w-full">
              <a href={crmPath("/login")}>Log in</a>
            </Button>
            <Button asChild className="w-full">
              <a href={crmPath("/signup")}>Start Free Trial</a>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
