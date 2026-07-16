import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { crmPath } from "@/lib/config";

export function Cta() {
  return (
    <section className="py-24 sm:py-28">
      <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-br from-brand-dark via-brand to-brand-light px-8 py-16 text-center sm:px-16 lg:px-24">
          <div className="pointer-events-none absolute inset-0 opacity-20">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                backgroundSize: "24px 24px",
              }}
            />
          </div>

          <div className="relative">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to transform your sales pipeline?
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-teal-50/90">
              Join real estate teams using EstateVoxa to respond faster, follow
              up smarter, and close more deals — all from their phones.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                className="bg-white text-brand-dark shadow-lg hover:bg-slate-50"
                asChild
              >
                <a href={crmPath("/signup")}>
                  Get started free
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 bg-transparent text-white hover:bg-white/10"
                asChild
              >
                <a href={crmPath("/login")}>Log in to your account</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
