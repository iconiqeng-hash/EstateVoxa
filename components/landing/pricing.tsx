import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { crmPath } from "@/lib/config";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Starter",
    price: "₹2,499",
    period: "/month",
    description: "For small teams getting started with digital lead management.",
    features: [
      "Up to 5 team members",
      "500 leads / month",
      "Lead CRM & timeline",
      "Property inventory",
      "WhatsApp & call actions",
      "Email support",
    ],
    cta: "Start free trial",
    highlighted: false,
  },
  {
    name: "Professional",
    price: "₹5,999",
    period: "/month",
    description: "For growing agencies that need automation and call bridging.",
    features: [
      "Up to 20 team members",
      "Unlimited leads",
      "Twilio call bridge",
      "Follow-up automation",
      "GPS attendance tracking",
      "Reports & analytics",
      "Priority support",
    ],
    cta: "Start free trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "₹12,999",
    period: "/month",
    description: "For large brokerages with multiple offices and custom workflows.",
    features: [
      "Unlimited team members",
      "Multi-office setup",
      "Custom webhook integrations",
      "Social media calendar + AI",
      "Dedicated account manager",
      "SLA & onboarding",
      "Custom reporting",
    ],
    cta: "Contact sales",
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="border-t border-slate-100 bg-slate-50/50 py-24 sm:py-28">
      <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="w-full">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">
            Pricing
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Simple plans that scale with your team
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            All plans include a 14-day free trial. Prices shown are indicative —
            final pricing may vary by team size.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "relative flex flex-col rounded-2xl border bg-white p-8 shadow-sm",
                plan.highlighted
                  ? "border-brand shadow-lg shadow-brand/10 ring-1 ring-brand/20"
                  : "border-slate-200"
              )}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-4 py-1 text-xs font-semibold text-white">
                  Most popular
                </span>
              )}

              <div>
                <h3 className="text-lg font-semibold text-slate-900">{plan.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{plan.description}</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-bold tracking-tight text-slate-900">
                    {plan.price}
                  </span>
                  <span className="text-sm text-slate-500">{plan.period}</span>
                </div>
              </div>

              <ul className="mt-8 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-slate-600">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                className="mt-8 w-full"
                variant={plan.highlighted ? "default" : "outline"}
                asChild
              >
                <a href={crmPath("/signup")}>{plan.cta}</a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
