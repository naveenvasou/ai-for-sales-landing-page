import { MessageSquare, Phone, ArrowRight, Zap, Calendar, Users } from "lucide-react";
import { Button } from "./ui/button";

export function Products() {
  return (
    <section id="products" className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">
            Two AI agents. Infinite revenue potential.
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Deploy both and capture every opportunity, across every channel.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* AI Sales Chatbot */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity" />
            <div className="relative bg-white border-2 border-slate-200 rounded-3xl p-8 md:p-10 hover:border-blue-500 transition-all duration-300 h-full">
              <div className="h-16 w-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <MessageSquare className="h-8 w-8 text-white" />
              </div>
              
              <h3 className="text-3xl mb-4">AI Sales Chatbot</h3>
              <p className="text-xl text-slate-600 mb-8">
                Turns your website traffic into booked meetings.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <Zap className="h-5 w-5 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-slate-900">Instant engagement</p>
                    <p className="text-sm text-slate-600">Greets visitors within seconds of landing on your site</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Users className="h-5 w-5 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-slate-900">Lead qualification</p>
                    <p className="text-sm text-slate-600">Asks the right questions to identify serious buyers</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Calendar className="h-5 w-5 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-slate-900">Seamless booking</p>
                    <p className="text-sm text-slate-600">Syncs with your calendar and schedules demos automatically</p>
                  </div>
                </div>
              </div>

              {/* Chat Interface Mockup */}
              <div className="bg-slate-50 rounded-xl p-4 space-y-3 mb-6">
                <div className="bg-white rounded-lg px-4 py-2 shadow-sm border border-slate-200 max-w-[85%]">
                  <p className="text-sm text-slate-700">👋 Hi! How can I help you today?</p>
                </div>
                <div className="bg-blue-600 text-white rounded-lg px-4 py-2 shadow-sm max-w-[85%] ml-auto">
                  <p className="text-sm">Tell me about your pricing</p>
                </div>
                <div className="bg-white rounded-lg px-4 py-2 shadow-sm border border-slate-200 max-w-[85%]">
                  <p className="text-sm text-slate-700">I'd be happy to! Let me book a quick call to walk you through options...</p>
                </div>
              </div>

              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                Learn More
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* AI Voice Agent */}
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity" />
            <div className="relative bg-white border-2 border-slate-200 rounded-3xl p-8 md:p-10 hover:border-purple-500 transition-all duration-300 h-full">
              <div className="h-16 w-16 bg-purple-600 rounded-2xl flex items-center justify-center mb-6">
                <Phone className="h-8 w-8 text-white" />
              </div>
              
              <h3 className="text-3xl mb-4">AI Voice Agent</h3>
              <p className="text-xl text-slate-600 mb-8">
                Handles calls, books appointments, and follows up leads 24/7.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <Phone className="h-5 w-5 text-purple-600 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-slate-900">Never miss a call</p>
                    <p className="text-sm text-slate-600">Answers every inbound call, even after hours</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Users className="h-5 w-5 text-purple-600 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-slate-900">Natural conversations</p>
                    <p className="text-sm text-slate-600">Speaks naturally, understands intent, builds rapport</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Calendar className="h-5 w-5 text-purple-600 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-slate-900">Smart scheduling</p>
                    <p className="text-sm text-slate-600">Books appointments and sends confirmations via SMS</p>
                  </div>
                </div>
              </div>

              {/* Voice Interface Mockup */}
              <div className="bg-slate-50 rounded-xl p-6 mb-6">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="h-12 w-12 bg-purple-600 rounded-full flex items-center justify-center">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-900">Incoming Call</p>
                    <p className="text-xs text-slate-500">(+91) 8870412329</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <div className="h-1 w-1 bg-purple-600 rounded-full animate-pulse" />
                    <div className="h-2 bg-purple-200 rounded-full w-32" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="h-1 w-1 bg-purple-600 rounded-full animate-pulse" />
                    <div className="h-2 bg-purple-200 rounded-full w-24" />
                  </div>
                  <p className="text-xs text-slate-600 pt-2">AI: "I'd be happy to schedule that for you. What time works best?"</p>
                </div>
              </div>

              <Button className="w-full bg-purple-600 hover:bg-purple-700">
                Learn More
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
