import { X, Check } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Problem() {
  const beforeItems = [
    "Missed calls go to voicemail",
    "Slow response times lose leads",
    "Team wastes time on unqualified prospects",
    "No follow-up on after-hours inquiries",
  ];

  const afterItems = [
    "Every call answered instantly, 24/7",
    "Immediate responses to all inquiries",
    "AI qualifies leads before handoff",
    "Automated follow-up around the clock",
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl">
            Every business loses revenue from missed calls, slow responses, and unqualified leads.
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Our AI agents never miss an inquiry. They respond instantly, qualify leads, and hand off only the serious buyers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Before AI */}
          <div className="bg-white rounded-2xl p-8 border-2 border-red-200">
            <div className="flex items-center mb-6">
              <div className="h-12 w-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
                <X className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="text-2xl">Before AI</h3>
            </div>
            <ul className="space-y-4">
              {beforeItems.map((item, index) => (
                <li key={index} className="flex items-start">
                  <X className="h-5 w-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* After AI */}
          <div className="bg-slate-900 text-white rounded-2xl p-8 border-2 border-slate-900 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
            <div className="relative">
              <div className="flex items-center mb-6">
                <div className="h-12 w-12 bg-green-500 rounded-full flex items-center justify-center mr-4">
                  <Check className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl">After AI</h3>
              </div>
              <ul className="space-y-4">
                {afterItems.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="h-5 w-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-100">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
