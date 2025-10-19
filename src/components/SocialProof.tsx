import { Card } from "./ui/card";
import { TrendingUp, Clock, Phone } from "lucide-react";

export function SocialProof() {
  const outcomes = [
    {
      icon: Clock,
      stat: "30+ hours/week",
      description: "saved in manual follow-ups for a real estate client.",
    },
    {
      icon: Phone,
      stat: "40%",
      description: "of missed inbound calls recovered for a local clinic.",
    },
    {
      icon: TrendingUp,
      stat: "Fortune 500",
      description: "Built using the same AI stack used by Fortune 500 sales teams.",
    },
  ];

  return (
    <section id="proof" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid md:grid-cols-3 gap-8">
          {outcomes.map((outcome, index) => {
            const Icon = outcome.icon;
            return (
              <Card 
                key={index}
                className="p-8 border-2 hover:border-slate-900 transition-all duration-300 hover:shadow-lg"
              >
                <Icon className="h-10 w-10 mb-4 text-slate-900" />
                <p className="text-3xl mb-2">{outcome.stat}</p>
                <p className="text-slate-600">{outcome.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
