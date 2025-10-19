import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { ArrowRight, Mail, Building2, Phone } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function FinalCTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Copy */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl lg:text-6xl leading-tight">
                Ready to recover missed revenue?
              </h2>
              <p className="text-2xl text-blue-200">
                Let's deploy your first AI agent this week.
              </p>
            </div>
            
            <div className="space-y-6 pt-4">
              <div className="flex items-start space-x-4">
                <div className="h-12 w-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <ArrowRight className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xl mb-1">Free demo & consultation</h4>
                  <p className="text-slate-300">See exactly how AI agents would work for your business</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="h-12 w-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <ArrowRight className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xl mb-1">Fast deployment</h4>
                  <p className="text-slate-300">Most clients are live within 5-7 business days</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="h-12 w-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <ArrowRight className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xl mb-1">No long-term contracts</h4>
                  <p className="text-slate-300">Start seeing ROI immediately, scale as you grow</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Contact Form */}
          <div className="bg-white text-slate-900 rounded-2xl p-8 shadow-2xl">
            <h3 className="text-2xl mb-6">Get Your Free Demo</h3>
            
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block mb-2 text-sm text-slate-700">
                  Full Name *
                </label>
                <Input 
                  id="name"
                  placeholder="John Smith" 
                  required
                  className="w-full"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block mb-2 text-sm text-slate-700">
                  Work Email *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <Input 
                    id="email"
                    type="email"
                    placeholder="john@company.com" 
                    required
                    className="w-full pl-10"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="company" className="block mb-2 text-sm text-slate-700">
                  Company Name *
                </label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <Input 
                    id="company"
                    placeholder="Acme Inc." 
                    required
                    className="w-full pl-10"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="phone" className="block mb-2 text-sm text-slate-700">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <Input 
                    id="phone"
                    type="tel"
                    placeholder="(555) 123-4567" 
                    className="w-full pl-10"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="message" className="block mb-2 text-sm text-slate-700">
                  What would you like to discuss?
                </label>
                <Textarea 
                  id="message"
                  placeholder="Tell us about your business goals..." 
                  rows={4}
                  className="w-full resize-none"
                />
              </div>
              
              <Button 
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-800 h-12"
              >
                Get My Free Demo
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              
              <p className="text-xs text-slate-500 text-center">
                By submitting, you agree to our privacy policy. We'll never share your information.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
