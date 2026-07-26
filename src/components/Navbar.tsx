import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Heart } from "lucide-react";

const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "work", label: "Our Work" },
  { id: "impact", label: "Impact" },
  { id: "involved", label: "Get Involved" },
  { id: "resources", label: "Resources" },
  { id: "contact", label: "Contact" },
];

export function Navbar({ activeSection }: { activeSection: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <button
          onClick={() => scrollTo("home")}
          className="flex items-center gap-2 group"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <span className="text-white font-bold text-sm">BF</span>
          </div>
          <div className="text-left leading-tight">
            <div className={`font-serif font-bold text-lg ${scrolled ? "text-stone-800" : "text-white"}`}>
              Betteh Fambul
            </div>
            <div className={`text-[10px] tracking-[0.2em] font-semibold ${scrolled ? "text-orange-600" : "text-orange-400"}`}>
              INITIATIVE
            </div>
          </div>
        </button>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-all ${
                activeSection === link.id
                  ? scrolled
                    ? "text-emerald-700 bg-emerald-50"
                    : "text-white bg-white/15"
                  : scrolled
                  ? "text-stone-600 hover:text-emerald-700 hover:bg-stone-50"
                  : "text-white/80 hover:text-white hover:bg-white/10"
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button
            onClick={() => scrollTo("involved")}
            className="bg-orange-600 hover:bg-orange-700 text-white shadow-md"
          >
            <Heart className="w-4 h-4 mr-1" />
            Support Our Work
          </Button>
        </div>

        <button
          className={`lg:hidden p-2 rounded-lg ${scrolled ? "text-stone-800" : "text-white"}`}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-stone-200 shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? "text-emerald-700 bg-emerald-50"
                    : "text-stone-600 hover:bg-stone-50"
                }`}
              >
                {link.label}
              </button>
            ))}
            <Button
              onClick={() => scrollTo("involved")}
              className="w-full mt-2 bg-orange-600 hover:bg-orange-700 text-white"
            >
              <Heart className="w-4 h-4 mr-1" />
              Support Our Work
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}