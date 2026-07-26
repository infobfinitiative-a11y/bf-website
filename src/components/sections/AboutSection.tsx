import { Target, Eye, Heart, Leaf, Users, Shield } from "lucide-react";

const values = [
  { icon: Heart, title: "Family First", desc: "We believe strong families are the foundation of resilient communities.", color: "text-rose-500", bg: "bg-rose-50" },
  { icon: Shield, title: "Child Protection", desc: "Every child deserves to grow up safe, loved, and protected from harm.", color: "text-emerald-600", bg: "bg-emerald-50" },
  { icon: Users, title: "Community-Led", desc: "Solutions are owned and driven by the communities we serve.", color: "text-amber-600", bg: "bg-amber-50" },
  { icon: Leaf, title: "Sustainability", desc: "We promote environmental stewardship and long-term resilience.", color: "text-teal-600", bg: "bg-teal-50" },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae7f00?w=800&q=80"
                alt="Community in Sierra Leone"
                className="w-full h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/40 to-transparent" />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -right-2 sm:right-6 bg-white rounded-2xl shadow-xl p-5 border border-stone-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                  <Users className="w-6 h-6 text-emerald-700" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-stone-800">5,000+</div>
                  <div className="text-xs text-stone-500">Community Members Reached</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-4">
              <Target className="w-4 h-4" />
              About BFI
            </div>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-stone-800 mb-6 leading-tight">
              Building resilience from the <span className="text-emerald-600">family outward</span>.
            </h2>
            <p className="text-stone-600 leading-relaxed mb-4">
              The Betteh Fambul Initiative (BFI) is a community-centred non-profit organization rooted in Sierra Leone. We believe that lasting change begins with the family — the first and most enduring unit of community.
            </p>
            <p className="text-stone-600 leading-relaxed mb-8">
              Our approach follows a simple but powerful model: when families are strong, children are protected, youth are empowered, and communities become resilient. We work hand-in-hand with local communities to turn this vision into reality.
            </p>

            {/* Mission & Vision */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <div className="p-5 rounded-xl bg-white border border-stone-200 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-semibold text-stone-800">Our Mission</h3>
                </div>
                <p className="text-sm text-stone-600 leading-relaxed">
                  To strengthen families, protect children, empower youth, and build resilient communities across Sierra Leone.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-white border border-stone-200 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="w-5 h-5 text-teal-600" />
                  <h3 className="font-semibold text-stone-800">Our Vision</h3>
                </div>
                <p className="text-sm text-stone-600 leading-relaxed">
                  A Sierra Leone where every family is strong, every child is safe, and every community is resilient.
                </p>
              </div>
            </div>

            {/* Values */}
            <div className="grid sm:grid-cols-2 gap-3">
              {values.map((v) => (
                <div key={v.title} className="flex items-start gap-3 p-3 rounded-lg hover:bg-white transition-colors">
                  <div className={`w-10 h-10 rounded-lg ${v.bg} flex items-center justify-center flex-shrink-0`}>
                    <v.icon className={`w-5 h-5 ${v.color}`} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-stone-800">{v.title}</h4>
                    <p className="text-xs text-stone-500 leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}