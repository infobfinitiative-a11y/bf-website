import { FileText, Download, Shield, BookOpen, Image, File, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const resources = [
  { icon: FileText, title: "Annual Report 2024", desc: "Read about our programmes, impact, and financials from the past year.", type: "PDF · 2.4 MB", color: "text-emerald-600", bg: "bg-emerald-50" },
  { icon: Shield, title: "Safeguarding Policy", desc: "Our comprehensive policy for protecting children and vulnerable adults.", type: "PDF · 1.1 MB", color: "text-rose-500", bg: "bg-rose-50" },
  { icon: BookOpen, title: "Climate Education Guide", desc: "A community resource for teaching climate awareness in schools.", type: "PDF · 3.8 MB", color: "text-green-700", bg: "bg-green-50" },
  { icon: Image, title: "Programme Brochure", desc: "Overview of all five thematic areas and our development model.", type: "PDF · 4.2 MB", color: "text-amber-600", bg: "bg-amber-50" },
  { icon: File, title: "Strategic Plan 2024–2028", desc: "Our five-year roadmap for building family-centred resilience.", type: "PDF · 5.6 MB", color: "text-teal-600", bg: "bg-teal-50" },
  { icon: BookOpen, title: "Parenting Toolkit", desc: "Practical resources for families to strengthen bonds and communication.", type: "PDF · 2.9 MB", color: "text-indigo-600", bg: "bg-indigo-50" },
];

export function ResourcesSection() {
  return (
    <section id="resources" className="py-20 lg:py-28 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-4">
            <FileText className="w-4 h-4" />
            Resources
          </div>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-stone-800 mb-4">
            Reports, Policies & Toolkits
          </h2>
          <p className="text-stone-600 leading-relaxed">
            We believe in transparency and knowledge sharing. Download our reports, policies, and community resources.
          </p>
        </div>

        {/* Resources grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {resources.map((res) => (
            <div
              key={res.title}
              className="group bg-white rounded-2xl p-6 border border-stone-100 shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl ${res.bg} flex items-center justify-center flex-shrink-0`}>
                  <res.icon className={`w-6 h-6 ${res.color}`} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-stone-800 mb-1 group-hover:text-emerald-700 transition-colors">
                    {res.title}
                  </h3>
                  <p className="text-sm text-stone-500 leading-relaxed mb-3">{res.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-stone-400 font-medium">{res.type}</span>
                    <div className="flex items-center gap-1 text-xs font-semibold text-emerald-600 group-hover:gap-2 transition-all">
                      <Download className="w-3.5 h-3.5" />
                      Download
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA banner */}
        <div className="mt-12 rounded-2xl bg-gradient-to-r from-emerald-700 to-teal-800 p-8 lg:p-10 text-center">
          <h3 className="font-serif text-2xl font-bold text-white mb-3">
            Want to learn more about our work?
          </h3>
          <p className="text-emerald-100 mb-6 max-w-xl mx-auto">
            Get in touch with our team for detailed programme information, partnership inquiries, or media requests.
          </p>
          <Button
            size="lg"
            className="bg-white text-emerald-700 hover:bg-stone-50"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Contact Us
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}