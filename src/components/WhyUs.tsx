import { Brain, Palette, Link2, Shield } from "lucide-react";

export function WhyUs() {
  const features = [
    {
      icon: Brain,
      title: "Context-aware AI",
      description: "Unlike generic chatbots, our AI agents understand context, capture intent, and adapt to each conversation.",
    },
    {
      icon: Palette,
      title: "Your brand voice",
      description: "Trained on your sales playbook. Speaks in your brand's tone. Sounds like your best salesperson.",
    },
    {
      icon: Link2,
      title: "Seamless integrations",
      description: "Connects with your CRM, calendar, and tools. No manual data entry. Everything syncs automatically.",
    },
    {
      icon: Shield,
      title: "Enterprise-grade security",
      description: "Built with the same infrastructure trusted by Fortune 500 companies. Your data stays secure.",
    },
  ];

  const techLogos = [
    { name: "OpenAI", color: "text-slate-700" },
    { name: "Twilio", color: "text-slate-700" },
    { name: "HubSpot", color: "text-slate-700" },
    { name: "Zapier", color: "text-slate-700" },
    { name: "Salesforce", color: "text-slate-700" },
  ];

  return (
    <section id="why-us" className="py-24 bg-slate-900 text-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-6">
            Why choose us over generic chatbots?
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Unlike generic chatbots, our AI agents understand context, capture intent, and integrate with your CRM.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="space-y-4">
                <div className="h-12 w-12 bg-white/10 rounded-xl flex items-center justify-center">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Tech Stack Partners */}
        <div className="border-t border-slate-800 pt-12">
          <p className="text-center text-slate-500 mb-8 uppercase text-sm tracking-wider">
            Powered by industry-leading technology
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12">
            {techLogos.map((logo, index) => (
              <div 
                key={index}
                className="px-6 py-3 bg-white/5 rounded-lg border border-white/10"
              >
                <span className={`text-2xl ${logo.color} opacity-80`}>
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
