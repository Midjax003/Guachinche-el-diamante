import { useState, useEffect } from "react";
import { Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Inicio", href: "#" },
    { name: "El Guachinche", href: "#about" },
    { name: "La Carta", href: "#menu" },
    { name: "Reseñas", href: "#testimonials" },
    { name: "Ubicación", href: "#location" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b shadow-sm py-2"
          : "bg-transparent py-4 md:py-6"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <a href="#" className="flex flex-col items-start gap-1">
          <span className={`font-serif text-xl md:text-2xl font-bold tracking-tight transition-colors duration-300 ${isScrolled ? "text-primary" : "text-white"}`}>
            El Diamante
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isScrolled ? "text-foreground" : "text-white/90"
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <Button
            asChild
            variant={isScrolled ? "default" : "secondary"}
            className="rounded-full shadow-lg font-bold"
          >
            <a href="tel:+34822105830" className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>Llamar</span>
            </a>
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <Button
            asChild
            variant={isScrolled ? "default" : "secondary"}
            size="sm"
            className="rounded-full"
          >
            <a href="tel:+34822105830">
              <Phone className="w-4 h-4" />
            </a>
          </Button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`p-2 transition-colors ${isScrolled ? "text-foreground" : "text-white"}`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-background border-b shadow-lg md:hidden">
          <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-foreground py-2 border-b border-border/50 last:border-0"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4">
              <Button asChild className="w-full rounded-full font-bold" size="lg">
                <a href="tel:+34822105830" className="flex items-center justify-center gap-2">
                  <Phone className="w-5 h-5" />
                  <span>Reservar por Teléfono</span>
                </a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
