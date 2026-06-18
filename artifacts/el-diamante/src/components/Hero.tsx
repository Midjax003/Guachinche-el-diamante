import { motion } from "framer-motion";
import { Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative h-[100dvh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-grill.png"
          alt="Brasas de Guachinche El Diamante"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-primary-foreground border border-primary/30 text-sm font-medium tracking-widest uppercase mb-6 backdrop-blur-sm">
            Tenerife
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-6 leading-tight drop-shadow-lg">
            Guachinche <br />
            <span className="text-primary italic">El Diamante</span>
          </h1>
          <p className="text-lg md:text-2xl text-white/90 mb-10 font-light max-w-2xl mx-auto drop-shadow">
            Sabor a brasas, vino de cosecha y tradición canaria en La Laguna. Como el almuerzo del domingo en familia.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="rounded-full text-base md:text-lg px-8 py-6 shadow-xl shadow-primary/20 bg-primary hover:bg-primary/90 text-primary-foreground font-bold group"
            >
              <a href="tel:+34822105830">
                <Phone className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                Llamar para Reservar
              </a>
            </Button>
            <span className="text-white/70 text-sm mt-2 sm:mt-0 sm:ml-4">
              Tel: 822 10 58 30
            </span>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-white transition-colors"
      >
        <ChevronDown className="w-8 h-8 animate-bounce" />
      </motion.a>
    </section>
  );
}
