import { Button } from "./ui/button";
import { Check, Zap } from "lucide-react";
import { Card } from "./ui/card";

export function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "1,497",
      description: "Perfect for small businesses testing AI automation",
      features: [
        "AI Sales Chatbot OR Voice Agent",
        "Up to 500 conversations/month",
        "Basic CRM integration",
        "Email support",
        "Setup & training included",
      ],
      cta: "Get Started",
      popular: false,
    },
    {
      name: "Growth",
      price: "2,997",
      description: "Best for growing businesses ready to scale",
      features: [
        "AI Sales Chatbot AND Voice Agent",
        "Up to 2,000 conversations/month",
        "Advanced CRM & calendar integrations",
        "Priority support",
        "Custom voice & tone training",
        "Monthly performance reports",
      ],
      cta: "Start Free Trial",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For businesses with complex needs",
      features: [
        "Unlimited conversations",
        "White-label solution",
        "Dedicated account manager",
        "Custom AI model training",
        "Advanced analytics & reporting",
        "Multi-location support",
        "API access",
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            No hidden fees. Cancel anytime. Start seeing ROI from day one.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`p-8 relative ${
                plan.popular
                  ? "border-2 border-slate-900 shadow-xl"
                  : "border-2 border-slate-200"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-slate-900 text-white px-4 py-1 rounded-full flex items-center space-x-1 text-sm">
                    <Zap className="h-3 w-3" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl mb-2">{plan.name}</h3>
                <p className="text-sm text-slate-600">{plan.description}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline">
                  {plan.price !== "Custom" && (
                    <span className="text-sm text-slate-600 mr-1">$</span>
                  )}
                  <span className="text-4xl">{plan.price}</span>
                  {plan.price !== "Custom" && (
                    <span className="text-slate-600 ml-2">/month</span>
                  )}
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-slate-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${
                  plan.popular
                    ? "bg-slate-900 hover:bg-slate-800"
                    : "bg-white border-2 border-slate-900 text-slate-900 hover:bg-slate-50"
                }`}
              >
                {plan.cta}
              </Button>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-slate-600">
            All plans include a 14-day money-back guarantee. No questions asked.
          </p>
        </div>
      </div>
    </section>
  );
}
