import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-background relative">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-primary font-medium tracking-widest uppercase text-sm">
              Nuestra Esencia
            </h2>
            <h3 className="text-4xl md:text-5xl font-serif text-foreground leading-tight">
              Un guachinche <br />
              <span className="text-muted-foreground italic">de verdad.</span>
            </h3>
            <div className="w-20 h-1 bg-primary/30 rounded-full my-8"></div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              En Guachinche El Diamante no buscamos pretensiones. Buscamos el sabor de nuestra tierra, el calor de la familia y el aroma inconfundible de la carne asada a la leña.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Servimos raciones generosas, acompañadas siempre de papas arrugadas, buenos mojos y el vino de la casa servido en jarra, como marca la tradición canaria.
            </p>
            <div className="pt-6">
              <div className="flex items-center gap-6">
                <div className="flex flex-col">
                  <span className="text-3xl font-serif text-foreground">4.1</span>
                  <div className="flex text-yellow-500 gap-1 text-sm mt-1">
                    ★★★★☆
                  </div>
                  <span className="text-sm text-muted-foreground mt-1">372 reseñas</span>
                </div>
                <div className="w-px h-16 bg-border"></div>
                <div className="flex flex-col">
                  <span className="text-lg font-medium text-foreground">Precio medio</span>
                  <span className="text-2xl font-serif text-muted-foreground mt-1">10–20€</span>
                  <span className="text-sm text-muted-foreground mt-1">por persona</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden relative shadow-2xl">
              <img
                src="/tavern-interior.png"
                alt="Interior rústico de Guachinche El Diamante"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border-4 border-white/10 rounded-2xl z-10 m-4 pointer-events-none mix-blend-overlay"></div>
            </div>
            {/* Decorator blob */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -top-6 -right-6 w-40 h-40 bg-secondary/10 rounded-full blur-3xl -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
