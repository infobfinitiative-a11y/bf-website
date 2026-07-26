import { Heart, HandHeart, Users, Shield, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const opportunities = [
  {
    icon: Heart,
    title: "Donate",
    desc: "Your financial support powers our programmes across Sierra Leone. Every contribution, big or small, makes a difference.",
    cta: "Support Our Work",
    color: "bg-orange-600",
    lightBg: "bg-orange-50",
    border: "border-orange-200",
    points: ["One-time or monthly giving", "Fund specific programmes", "Transparent reporting"],
  },
  {
    icon: Users,
    title: "Volunteer",
    desc: "Join our team of dedicated volunteers working on the ground in communities across Sierra Leone.",
    cta: "Join as Volunteer",
    color: "bg-emerald-600",
    lightBg: "bg-emerald-50",
    border: "border-emerald-200",
    points: ["Community outreach", "Programme support", "Skills-based volunteering"],
  },
  {
    icon: HandHeart,
    title: "Partner With Us",
    desc: "We work with NGOs, government agencies, businesses, and community organizations to maximize our impact.",
    cta: "Explore Partnerships",
    color: "bg-teal-600",
    lightBg: "bg-teal-50",
    border: "border-teal-200",
    points: ["Programmatic partnerships", "Corporate CSR", "Funding collaborations"],
  },
];

export function GetInvolvedSection() {
  return (
    <section id="involved" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-sm font-medium mb-4">
            <HandHeart className="w-4 h-4" />
            Get Involved
          </div>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-stone-800 mb-4">
            Be Part of the Change
          </h2>
          <p className="text-stone-600 leading-relaxed">
            There are many ways to support BFI's mission. Whether you give, volunteer, or partner with us, you're helping build stronger families and resilient communities.
          </p>
        </div>

        {/* Opportunities */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {opportunities.map((opp) => (
            <div
              key={opp.title}
              className={`p-7 rounded-2xl ${opp.lightBg} border ${opp.border} flex flex-col`}
            >
              <div className={`w-14 h-14 rounded-2xl ${opp.color} flex items-center justify-center mb-5 shadow-md`}>
                <opp.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-800 mb-3">{opp.title}</h3>
              <p className="text-sm text-stone-600 leading-relaxed mb-5">{opp.desc}</p>
              <ul className="space-y-2 mb-6 flex-1">
                {opp.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-stone-700">
                    <CheckCircle className="w-4 h-4 text-stone-400 flex-shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
              <Button
                className={`${opp.color} hover:opacity-90 text-white w-full`}
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                {opp.cta}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          ))}
        </div>

        {/* Safeguarding banner */}
        <div className="rounded-2xl bg-stone-800 p-8 lg:p-10 flex flex-col lg:flex-row items-start lg:items-center gap-6">
          <div className="w-14 h-14 rounded-2xl bg-emerald-600 flex items-center justify-center flex-shrink-0">
            <Shield className="w-7 h-7 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-serif text-xl font-bold text-white mb-2">Our Commitment to Safeguarding</h3>
            <p className="text-stone-300 text-sm leading-relaxed">
              BFI is committed to protecting the safety and dignity of every person we serve — especially children and vulnerable adults. We maintain strict safeguarding policies, conduct regular training, and ensure all staff and volunteers are vetted. Safeguarding is everyone's responsibility.
            </p>
          </div>
          <Button
            variant="outline"
            className="border-stone-600 text-white hover:bg-stone-700 flex-shrink-0"
            onClick={() => document.getElementById("resources")?.scrollIntoView({ behavior: "smooth" })}
          >
            Learn More
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}