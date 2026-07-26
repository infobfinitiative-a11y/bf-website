import { ArrowRight, Users, Heart, Sprout, Shield, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

const modelSteps = [
  { label: "FAMILY", icon: Home, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200" },
  { label: "CHILD", icon: Heart, color: "text-rose-500", bg: "bg-rose-50", border: "border-rose-200" },
  { label: "YOUTH", icon: Users, color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200" },
  { label: "COMMUNITY", icon: Shield, color: "text-teal-600", bg: "bg-teal-50", border: "border-teal-200" },
  { label: "RESILIENCE", icon: Sprout, color: "text-green-700", bg: "bg-green-100", border: "border-green-300" },
];

export function HomeSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-stone-800 via-emerald-900 to-teal-900" />
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1469474968028-56623f02d42e?w=1920&q=80')] bg-cover bg-center opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-transparent to-stone-900/40" />

      {/* Decorative blobs */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 backdrop-blur-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-200 text-sm font-medium">Family-Centred Community Resilience</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Strong Families.{" "}
            <span className="text-emerald-400">Protected Children.</span>{" "}
            <span className="text-amber-400">Empowered Youth.</span>{" "}
            <span className="text-teal-300">Resilient Communities.</span>
          </h1>

          <p className="text-lg text-stone-200 leading-relaxed mb-8 max-w-2xl">
            The Betteh Fambul Initiative is a community-centred non-profit organization in Sierra Leone, working to build stronger families, safer children, empowered young people, and resilient communities.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={() => scrollTo("involved")}
              size="lg"
              className="bg-orange-600 hover:bg-orange-700 text-white shadow-lg"
            >
              <Heart className="w-5 h-5 mr-2" />
              Support Our Work
            </Button>
            <Button
              onClick={() => scrollTo("work")}
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
            >
              Explore Our Work
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>

        {/* Development Model */}
        <div className="mt-16 lg:mt-20">
          <p className="text-emerald-300 text-sm font-semibold tracking-wider uppercase mb-4">
            Our Development Model
          </p>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {modelSteps.map((step, i) => (
              <div key={step.label} className="flex items-center gap-2 sm:gap-3">
                <div
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl ${step.bg} border ${step.border} backdrop-blur-sm`}
                >
                  <step.icon className={`w-5 h-5 ${step.color}`} />
                  <span className={`font-bold text-sm ${step.color}`}>{step.label}</span>
                </div>
                {i < modelSteps.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-white/40 hidden sm:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-auto" preserveAspectRatio="none">
          <path d="M0,60 C320,120 720,0 1440,60 L1440,120 L0,120 Z" fill="#fafaf9" />
        </svg>
      </div>
    </section>
  );
}