import { useState } from "react";
import { Button } from "./ui/button";
import { Play, MessageSquare, Phone } from "lucide-react";

export function Hero() {
  const [activeAgent, setActiveAgent] = useState<"chat" | "voice">("chat");

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-radial-blue-glow dark-bg from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
      
      <div className="relative z-10 container mx-auto px-4 py-20 pt-32 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Copy */}
          <div className="space-y-10 lg:pr-8">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl lg:text-[4rem] xl:text-[4.5rem] tracking-tight leading-[1.05]">
                Never lose another lead.
              </h1>
              <p className="text-xl md:text-2xl lg:text-3xl text-slate-300 leading-[1.3]">
                Convert website visitors and missed calls into booked customers — automatically.
              </p>
            </div>
            
            <p className="text-base md:text-lg lg:text-xl text-slate-400 leading-[1.6] max-w-xl">
              We deploy AI chat & voice agents that qualify leads, answer questions, and schedule appointments — so your team focuses only on ready-to-buy prospects.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                size="lg" 
                className="group relative bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:from-blue-700 hover:to-cyan-700 px-8 py-6 text-lg h-auto overflow-hidden transition-all duration-300 border-0"
                style={{ animation: 'glow-gradient 3s ease-in-out infinite' }}
              >
                <span className="relative z-10">Book a Free Demo</span>
                {/* Shimmer effect */}
                <div 
                  className="absolute inset-0 w-[200%] h-[200%] bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  style={{ 
                    animation: 'shimmer 3s ease-in-out infinite',
                    animationDelay: '0.5s'
                  }}
                />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="group relative border-2 border-purple-500/50 text-white hover:border-purple-400 hover:bg-purple-500/10 px-8 py-6 text-lg h-auto overflow-hidden transition-all duration-300 bg-transparent"
                style={{ animation: 'outline-glow 3s ease-in-out infinite' }}
              >
                <span className="relative z-10 flex items-center text-white">
                  <Play className="mr-2 h-5 w-5" />
                  See It in Action
                </span>
                {/* Subtle shimmer effect */}
                <div 
                  className="absolute inset-0 w-[200%] h-[200%] bg-gradient-to-r from-transparent via-purple-400/20 to-transparent"
                  style={{ 
                    animation: 'shimmer 3s ease-in-out infinite',
                    animationDelay: '1.5s'
                  }}
                />
              </Button>
            </div>
          </div>
          
          {/* Right Column - Interactive Visual */}
          <div className="relative lg:pl-8">
            {/* Toggle */}
            <div className="flex justify-center mb-6">
              <div className="inline-flex bg-slate-800/50 backdrop-blur-sm rounded-full p-1 border border-slate-700/50">
                <button
                  onClick={() => setActiveAgent("chat")}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-300 ${
                    activeAgent === "chat"
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/50"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <MessageSquare className="h-4 w-4" />
                  <span className="text-sm">Chat Agent</span>
                </button>
                <button
                  onClick={() => setActiveAgent("voice")}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-300 ${
                    activeAgent === "voice"
                      ? "bg-purple-600 text-white shadow-lg shadow-purple-600/50"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <Phone className="h-4 w-4" />
                  <span className="text-sm">Voice Agent</span>
                </button>
              </div>
            </div>

            {/* Visual Container */}
            <div className="relative aspect-video bg-slate-800 rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
              {/* Chat Agent Visual */}
              <div
                className={`absolute inset-0 transition-all duration-500 ${
                  activeAgent === "chat"
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 translate-x-full pointer-events-none"
                }`}
              >
                <div className="relative w-full h-full bg-gradient-to-br from-slate-800 to-slate-900">
                  <div className="absolute inset-0 p-6 flex flex-col justify-end space-y-3">
                    <div className="bg-blue-600 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%] self-start transform transition-all duration-700 delay-100">
                      <p className="text-sm text-white">Hi! I'm interested in your services...</p>
                    </div>
                    <div className="bg-slate-700 rounded-2xl rounded-br-sm px-4 py-3 max-w-[80%] self-end transform transition-all duration-700 delay-200">
                      <p className="text-sm text-white">Great! I can help you with that. What's the best time to schedule a demo?</p>
                    </div>
                    <div className="bg-blue-600 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%] self-start transform transition-all duration-700 delay-300">
                      <p className="text-sm text-white">How about tomorrow at 2pm?</p>
                    </div>
                    <div className="bg-slate-700 rounded-2xl rounded-br-sm px-4 py-3 max-w-[80%] self-end transform transition-all duration-700 delay-400">
                      <p className="text-sm text-white">Perfect! I've booked that for you. You'll receive a confirmation shortly.</p>
                    </div>
                  </div>
                  
                  <div className="absolute top-6 right-6">
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-xs text-slate-400">AI Active</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Voice Agent Visual */}
              <div
                className={`absolute inset-0 transition-all duration-500 ${
                  activeAgent === "voice"
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-full pointer-events-none"
                }`}
              >
                <div className="relative w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center p-8">
                  <div className="w-full max-w-md space-y-6">
                    {/* Incoming Call UI */}
                    <div className="bg-slate-700/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-600/50">
                      <div className="flex items-center space-x-4 mb-6">
                        <div className="h-16 w-16 bg-purple-600 rounded-full flex items-center justify-center animate-pulse">
                          <Phone className="h-8 w-8 text-white" />
                        </div>
                        <div>
                          <p className="text-white">Incoming Call</p>
                          <p className="text-sm text-slate-400">(+91) 8870412329</p>
                        </div>
                      </div>
                      
                      {/* Waveform Animation */}
                      <div className="space-y-3 mb-4">
                        <div className="flex items-center space-x-1 h-12">
                          {[...Array(20)].map((_, i) => (
                            <div
                              key={i}
                              className="flex-1 bg-purple-500 rounded-full"
                              style={{
                                height: `${Math.random() * 100}%`,
                                animation: `pulse ${1 + Math.random()}s ease-in-out infinite`,
                                animationDelay: `${i * 0.1}s`,
                              }}
                            />
                          ))}
                        </div>
                      </div>
                      
                      <div className="bg-slate-800/50 rounded-xl p-4">
                        <p className="text-sm text-slate-300">
                          <span className="text-purple-400">AI:</span> "I'd be happy to schedule that for you. What time works best for your demo?"
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="absolute top-6 right-6">
                    <div className="flex items-center space-x-2">
                      <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-xs text-slate-400">AI Active</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            
            
            {/* Floating stats */}
            <div className="absolute -bottom-6 -left-6 bg-white text-slate-900 rounded-xl p-4 shadow-xl">
              <p className="text-3xl">24/7</p>
              <p className="text-xs text-slate-600">Response Time</p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
