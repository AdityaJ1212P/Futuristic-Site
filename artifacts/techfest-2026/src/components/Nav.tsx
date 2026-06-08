import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { label: "About", href: "#about" },
    { label: "Competitions", href: "#competitions" },
    { label: "Space Zone", href: "#space-zone" },
    { label: "Register", href: "#register" },
  ];

  const scrollTo = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-glow-cyan">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <button onClick={() => scrollTo('#hero')} className="font-display text-2xl font-bold text-cyan-500 text-glow-cyan hover:text-cyan-400 transition-colors" data-testid="nav-logo">
          TECHFEST
        </button>

        {/* Desktop */}
        <div className="hidden md:flex space-x-8">
          {links.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="font-sans uppercase tracking-widest text-sm text-muted-foreground hover:text-cyan-400 transition-colors"
              data-testid={`nav-link-${link.label.toLowerCase().replace(" ", "-")}`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Mobile toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-cyan-500 hover:text-cyan-400 hover:bg-transparent"
          onClick={() => setIsOpen(!isOpen)}
          data-testid="nav-mobile-toggle"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 glass border-b border-cyan-500/30 py-4 flex flex-col space-y-4 items-center">
          {links.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="font-sans uppercase tracking-widest text-lg text-muted-foreground hover:text-cyan-400 transition-colors"
              data-testid={`nav-link-mobile-${link.label.toLowerCase().replace(" ", "-")}`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
