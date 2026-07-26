import { Users, Heart, TreePine, BookOpen, Home, TrendingUp } from "lucide-react";

const stats = [
  { value: "5,000+", label: "Community Members Reached", icon: Users, color: "text-emerald-600", bg: "bg-emerald-50" },
  { value: "1,200+", label: "Children Protected", icon: Heart, color: "text-rose-500", bg: "bg-rose-50" },
  { value: "800+", label: "Youth Empowered", icon: BookOpen, color: "text-amber-600", bg: "bg-amber-50" },
  { value: "3,000+", label: "Trees Planted", icon: TreePine, color: "text-green-700", bg: "bg-green-50" },
  { value: "450+", label: "Families Strengthened", icon: Home, color: "text-teal-600", bg: "bg-teal-50" },
  { value: "15", label: "Communities Engaged", icon: TrendingUp, color: "text-indigo-600", bg: "bg-indigo-50" },
];

const stories = [
  {
    name: "Aminata K.",
    role: "Mother, Freetown",
    quote: "BFI's parenting workshops helped me build a stronger bond with my children. Our family is closer than ever.",
    color: "border-emerald-200",
    bg: "bg-emerald-50",
  },
  {
    name: "Ibrahim S.",
    role: "Youth Leader, Bo",
    quote: "Through Fambul Futures, I learned leadership skills and now mentor other young people in my community.",
    color: "border-amber-200",
    bg: "bg-amber-50",
  },
  {
    name: "Fatmata B.",
    role: "Community Volunteer, Makeni",
    quote: "The tree planting campaign brought our community together. We're building a greener future for our children.",
    color: "border-green-300",
    bg: "bg-green-50",
  },
];

export function ImpactSection() {
  return (
    <section id="impact" className="py-20 lg:py-28 bg-gradient-to-b from-stone-50 to-emerald-50/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-4">
            <TrendingUp className="w-4 h-4" />
            Our Impact
          </div>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-stone-800 mb-4">
            Real Change, Measured & Felt
          </h2>
          <p className="text-stone-600 leading-relaxed">
            We track our progress through both numbers and stories — because every statistic represents a life touched.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-16">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm hover:shadow-md transition-shadow text-center"
            >
              <div className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center mx-auto mb-4`}>
                <stat.icon className={`w-7 h-7 ${stat.color}`} />
              </div>
              <div className="text-3xl lg:text-4xl font-bold text-stone-800 mb-1">{stat.value}</div>
              <div className="text-sm text-stone-500">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Stories of change */}
        <div className="text-center mb-10">
          <h3 className="font-serif text-2xl lg:text-3xl font-bold text-stone-800 mb-2">Stories of Change</h3>
          <p className="text-stone-600">Voices from the communities we serve.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {stories.map((story) => (
            <div
              key={story.name}
              className={`p-6 rounded-2xl ${story.bg} border ${story.color} relative`}
            >
              <div className="text-4xl text-stone-300 font-serif absolute top-4 right-5">"</div>
              <p className="text-stone-700 leading-relaxed mb-6 italic text-sm">
                "{story.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center font-bold text-stone-600 shadow-sm">
                  {story.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-stone-800 text-sm">{story.name}</div>
                  <div className="text-xs text-stone-500">{story.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}