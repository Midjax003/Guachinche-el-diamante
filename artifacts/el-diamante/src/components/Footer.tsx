import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-serif mb-6 text-white">Guachinche El Diamante</h2>
        <p className="text-secondary-foreground/70 max-w-md mx-auto mb-10">
          Auténtica comida casera canaria y carnes a la brasa en La Laguna. Te esperamos con la mesa puesta y el vino servido.
        </p>
        
        <div className="flex flex-col items-center justify-center gap-6 mb-12">
          <p className="text-sm tracking-widest uppercase text-white/50">¿Listo para comer?</p>
          <Button asChild size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-white font-bold text-lg px-8 py-6 shadow-xl shadow-black/20">
            <a href="tel:+34822105830">
              <Phone className="w-5 h-5 mr-2" />
              Llamar al 822 10 58 30
            </a>
          </Button>
        </div>

        <div className="pt-8 border-t border-white/10 text-sm text-secondary-foreground/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Guachinche El Diamante. Todos los derechos reservados.</p>
          <p>Cam. San Bartolomé de Geneto, 214, La Laguna.</p>
        </div>
      </div>
    </footer>
  );
}
