import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, PenTool } from "lucide-react";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass shadow-card border-b" : "bg-transparent"}`}>
      <div className="container mx-auto flex items-center justify-between h-16 px-4 lg:px-6">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-glow transition-transform group-hover:scale-105">
            <PenTool className="w-4.5 h-4.5 text-primary-foreground" />
          </div>
          <span className="text-lg font-extrabold tracking-tight text-foreground">CopyForge</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {[
            { href: "#how-it-works", label: "How It Works" },
            { href: "#features", label: "Features" },
            { href: "#pricing", label: "Pricing" },
            { href: "#testimonials", label: "Reviews" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <Link to="/login">
            <Button variant="ghost" size="sm" className="font-medium">Log in</Button>
          </Link>
          <Link to="/generator">
            <Button variant="hero" size="sm" className="shadow-glow">Generate Copy Free</Button>
          </Link>
        </div>

        <button className="md:hidden p-2 rounded-lg hover:bg-accent text-foreground transition-colors" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden glass border-t p-5 space-y-1 animate-fade-in">
          {["How It Works", "Features", "Pricing", "Reviews"].map((label) => (
            <a key={label} href={`#${label.toLowerCase().replace(/ /g, "-")}`} className="block px-4 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground transition-colors" onClick={() => setMobileOpen(false)}>
              {label}
            </a>
          ))}
          <div className="flex gap-2 pt-3">
            <Link to="/login" className="flex-1"><Button variant="outline" className="w-full" size="sm">Log in</Button></Link>
            <Link to="/generator" className="flex-1"><Button variant="hero" className="w-full" size="sm">Generate Copy</Button></Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
