import {
  ArrowRight,
  Phone,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { crmPath } from "@/lib/config";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl" />
        <div className="absolute top-32 right-0 h-72 w-72 rounded-full bg-brand-light/20 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgb(148 163 184 / 0.25) 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <div>
            <div className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 text-sm font-medium text-brand-dark">
              <Sparkles className="h-4 w-4 text-brand" />
              Built for real estate sales teams in India
            </div>

            <h1 className="animate-fade-up-delay-1 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-5xl xl:text-6xl xl:leading-[1.1]">
              Close more deals with a CRM that{" "}
              <span className="bg-gradient-to-r from-brand to-brand-light bg-clip-text text-transparent">
                works on your phone
              </span>
            </h1>

            <p className="animate-fade-up-delay-2 mt-6 text-lg leading-relaxed text-slate-600 sm:text-xl">
              EstateVoxa connects leads to agents instantly, automates follow-ups,
              and keeps your entire property pipeline in one place — from first
              inquiry to site visit.
            </p>

            <div className="animate-fade-up-delay-3 mt-10 flex flex-col gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <a href={crmPath("/signup")}>
                  Start 14-day free trial
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#features">Explore features</a>
              </Button>
            </div>

            <p className="mt-4 text-sm text-slate-500">
              No credit card required · Setup in under 10 minutes
            </p>
          </div>

          <div className="animate-fade-up-delay-3 w-full">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-2 shadow-2xl shadow-slate-200/60 ring-1 ring-slate-900/5">
            <div className="rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                    Live dashboard
                  </p>
                  <p className="mt-1 text-lg font-semibold text-slate-900">
                    Today&apos;s pipeline
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  12 active leads
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { label: "New leads", value: "24", change: "+18%", icon: TrendingUp },
                  { label: "Calls bridged", value: "47", change: "Today", icon: Phone },
                  { label: "Follow-ups due", value: "8", change: "3 hot", icon: Sparkles },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white bg-white/80 p-4 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-slate-500">{stat.label}</p>
                      <stat.icon className="h-4 w-4 text-brand" />
                    </div>
                    <p className="mt-2 text-2xl font-bold text-slate-900">{stat.value}</p>
                    <p className="mt-1 text-xs font-medium text-brand">{stat.change}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/10 text-sm font-semibold text-brand">
                    RS
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-900">Rahul Sharma</p>
                    <p className="text-sm text-slate-500">3BHK · Gurgaon · ₹75L–1.2Cr</p>
                  </div>
                  <span className="rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">
                    Hot lead
                  </span>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
