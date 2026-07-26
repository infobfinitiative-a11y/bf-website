import { useState } from "react";
import { Users, Shield, GraduationCap, HandHeart, Leaf, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const thematicAreas = [
  {
    id: "fambul-strong",
    title: "Fambul Strong",
    subtitle: "Family Strengthening",
    icon: Users,
    color: "emerald",
    bgClass: "bg-emerald-600",
    lightBg: "bg-emerald-50",
    textClass: "text-emerald-700",
    borderClass: "border-emerald-200",
    desc: "Supporting families with parenting skills, economic empowerment, and conflict resolution to build strong, stable homes.",
    activities: ["Parenting workshops", "Family mediation", "Economic empowerment", "Household support"],
  },
  {
    id: "safe-child",
    title: "Safe Child, Strong Fambul",
    subtitle: "Child Protection",
    icon: Shield,
    color: "rose",
    bgClass: "bg-rose-500",
    lightBg: "bg-rose-50",
    textClass: "text-rose-600",
    borderClass: "border-rose-200",
    desc: "Protecting children from violence, exploitation, and abuse through community-based safeguarding systems.",
    activities: ["Child safeguarding", "Community watch", "School safety", "Trauma support"],
  },
  {
    id: "fambul-futures",
    title: "Fambul Futures",
    subtitle: "Youth Empowerment",
    icon: GraduationCap,
    color: "amber",
    bgClass: "bg-amber-500",
    lightBg: "bg-amber-50",
    textClass: "text-amber-600",
    borderClass: "border-amber-200",
    desc: "Equipping young people with skills, mentorship, and opportunities to lead positive change in their communities.",
    activities: ["Skills training", "Mentorship", "Leadership development", "Youth clubs"],
  },
  {
    id: "we-all-na-one",
    title: "We All Na One",
    subtitle: "Community Empowerment",
    icon: HandHeart,
    color: "teal",
    bgClass: "bg-teal-600",
    lightBg: "bg-teal-50",
    textClass: "text-teal-700",
    borderClass: "border-teal-200",
    desc: "Fostering social cohesion, collective action, and inclusive community development across Sierra Leone.",
    activities: ["Community dialogues", "Social cohesion", "Inclusive development", "Collective action"],
  },
  {
    id: "resilient-fambul",
    title: "Resilient Fambul",
    subtitle: "Climate & Environmental Resilience",
    icon: Leaf,
    color: "green",
    bgClass: "bg-green-700",
    lightBg: "bg-green-50",
    textClass: "text-green-700",
    borderClass: "border-green-300",
    desc: "Building climate-resilient communities through education, tree planting, clean-ups, and responsible waste management.",
    activities: ["Climate education", "Community clean-ups", "Tree planting", "Youth climate action"],
  },
];

export function OurWorkSection() {
  const [active, setActive] = useState("resilient-fambul");
  const activeArea = thematicAreas.find((a) => a.id === active)!;

  return (
    <section id="work" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-4">
            <Leaf className="w-4 h-4" />
            Our Work
          </div>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-stone-800 mb-4">
            Five Thematic Areas, One Mission
          </h2>
          <p className="text-stone-600 leading-relaxed">
            Our work is organized into five interconnected thematic areas that together create a holistic pathway from family strength to community resilience.
          </p>
        </div>

        {/* Thematic area cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
          {thematicAreas.map((area) => (
            <button
              key={area.id}
              onClick={() => setActive(area.id)}
              className={`text-left p-5 rounded-2xl border-2 transition-all duration-300 ${
                active === area.id
                  ? `${area.lightBg} ${area.borderClass} shadow-md scale-[1.02]`
                  : "bg-stone-50 border-stone-100 hover:border-stone-200 hover:shadow-sm"
              }`}
            >
              <div className={`w-11 h-11 rounded-xl ${area.bgClass} flex items-center justify-center mb-3`}>
                <area.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className={`font-bold text-sm mb-1 ${active === area.id ? area.textClass : "text-stone-700"}`}>
                {area.title}
              </h3>
              <p className="text-xs text-stone-500">{area.subtitle}</p>
            </button>
          ))}
        </div>

        {/* Featured programme detail */}
        <div className={`rounded-3xl ${activeArea.lightBg} border-2 ${activeArea.borderClass} p-8 lg:p-12`}>
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 text-xs font-semibold text-stone-600 mb-4">
                <span className={`w-2 h-2 rounded-full ${activeArea.bgClass}`} />
                Featured Programme
              </div>
              <h3 className={`font-serif text-2xl lg:text-3xl font-bold ${activeArea.textClass} mb-3`}>
                {activeArea.title}
              </h3>
              <p className="text-stone-600 leading-relaxed mb-6">{activeArea.desc}</p>
              <div className="space-y-2.5">
                {activeArea.activities.map((act) => (
                  <div key={act} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full ${activeArea.bgClass} flex items-center justify-center flex-shrink-0`}>
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-sm text-stone-700 font-medium">{act}</span>
                  </div>
                ))}
              </div>
              <Button
                className={`mt-6 ${activeArea.bgClass} hover:opacity-90 text-white`}
                onClick={() => document.getElementById("involved")?.scrollIntoView({ behavior: "smooth" })}
              >
                Get Involved
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={active === "resilient-fambul"
                    ? "https://images.unsplash.com/photo-1542601906990-b4d3fb7781f0?w=800&q=80"
                    : "https://images.unsplash.com/photo-1488521787991-ed7bbaae7f00?w=800&q=80"
                  }
                  alt={activeArea.title}
                  className="w-full h-72 lg:h-80 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}