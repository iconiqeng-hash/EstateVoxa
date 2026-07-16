import {
  BarChart3,
  Building,
  CalendarCheck,
  MapPin,
  PhoneCall,
  Share2,
  ShareIcon,
  Users,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: PhoneCall,
    title: "Instant Call Bridge",
    description:
      "New webhook lead triggers an automatic call to your agent first, then bridges them directly to the lead via Twilio.",
  },
  {
    icon: Users,
    title: "Lead Management",
    description:
      "Full CRM with timeline, filters, status tracking, and temperature scoring so nothing slips through the cracks.",
  },
  {
    icon: Zap,
    title: "One-Click Actions",
    description:
      "Call, WhatsApp, or share property listings from the lead detail screen — no switching between apps.",
  },
  {
    icon: Building,
    title: "Property Inventory",
    description:
      "Manage listings with photos, pricing, and public share links your clients can open on any device.",
  },
  {
    icon: CalendarCheck,
    title: "Follow-ups & Reminders",
    description:
      "Templates, scheduled follow-ups, snooze, and completion tracking to keep every lead warm.",
  },
  {
    icon: MapPin,
    title: "GPS Attendance",
    description:
      "Field executives check in and out with location verification. Admins get a real-time attendance dashboard.",
  },
  {
    icon: ShareIcon,
    title: "Social Media Calendar",
    description:
      "Plan posts across channels with an AI caption helper and publish-ready content workflow.",
  },
  {
    icon: BarChart3,
    title: "Reports & Analytics",
    description:
      "Leads by source and status, agent performance metrics, and conversion insights at a glance.",
  },
  {
    icon: Share2,
    title: "Multi-Tenant & Secure",
    description:
      "Organization-scoped data with role-based access. Admins, managers, agents, and field teams each get the right view.",
  },
];

export function Features() {
  return (
    <section id="features" className="border-t border-slate-100 bg-slate-50/50 py-24 sm:py-28">
      <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="w-full">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">
            Features
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Everything your sales team needs, in one app
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            From lead capture to site visit — EstateVoxa handles the full
            real estate sales cycle without the spreadsheet chaos.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all hover:border-brand/30 hover:shadow-md hover:shadow-brand/5"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
