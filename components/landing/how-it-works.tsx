const steps = [
  {
    step: "01",
    title: "Capture leads automatically",
    description:
      "Connect Facebook Lead Ads, website forms, Zapier, or Make. Every inquiry lands in EstateVoxa instantly via webhook.",
  },
  {
    step: "02",
    title: "Agent gets called first",
    description:
      "The system assigns an agent and rings them via Twilio. They hear the lead source and press a key to connect.",
  },
  {
    step: "03",
    title: "Bridge & follow up",
    description:
      "Calls are bridged, logged with recordings, and follow-ups are scheduled. Share properties with one tap on WhatsApp.",
  },
  {
    step: "04",
    title: "Track & close",
    description:
      "Managers see pipeline reports, attendance, and agent performance. Close deals faster with full visibility.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 sm:py-28">
      <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid w-full gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              From lead to closed deal in four steps
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              EstateVoxa is designed around how real estate teams actually work —
              fast response times, mobile-first workflows, and zero manual data entry.
            </p>
          </div>

          <div className="relative space-y-8">
            <div className="absolute left-[19px] top-2 bottom-2 hidden w-px bg-gradient-to-b from-brand via-brand/40 to-transparent sm:block" />
            {steps.map((item) => (
              <div key={item.step} className="relative flex gap-6">
                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white shadow-md shadow-brand/30">
                  {item.step.slice(-1)}
                </div>
                <div className="pb-2">
                  <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
