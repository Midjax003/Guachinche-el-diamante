import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { X, ZoomIn } from "lucide-react";

type MenuItem = {
  name: string;
  price: string;
  desc?: string;
};

const menuData: Record<string, MenuItem[]> = {
  entrantes: [
    { name: "Sopa de Pollo", price: "3.50€" },
    { name: "Croquetas de Pollo", price: "4.50€ / 6€", desc: "Tapa / Ración" },
    { name: "Queso Asado", price: "5.40€" },
    { name: "Setas a la Plancha", price: "5€ / 8€", desc: "Tapa / Ración" },
    { name: "Garbanzas", price: "4.50€ / 6.20€", desc: "Tapa / Ración" },
    { name: "Aguacates Empanados", price: "6.50€" },
    { name: "Migas de Bacalao", price: "6.50€" },
    { name: "Salpicón de Atún", price: "4.50€ / 8€", desc: "Tapa / Ración" },
    { name: "Batata con Almogrote", price: "5.50€" },
    { name: "Huevos Estrellados", price: "8.50€" },
    { name: "Ensaladilla", price: "6.50€" },
    { name: "Escaldón", price: "5.50€" },
    { name: "Pimientos de Padrón", price: "7.50€" },
    { name: "Ensalada Mixta", price: "6.50€" },
  ],
  brasa: [
    { name: "Pollo", price: "4.90€ / 8.90€", desc: "Medio / Entero" },
    { name: "Bistec de Cerdo", price: "8.50€" },
    { name: "Solomillo de Cerdo", price: "13.90€" },
    { name: "Secreto Ibérico", price: "14.90€" },
    { name: "Entrecot", price: "12.90€" },
    { name: "Costillar de Cerdo", price: "12.50€/kg" },
    { name: "Chuleta Palo", price: "13.90€" },
    { name: "Solomillo de Res", price: "15€" },
    { name: "Solomillo Diamante", price: "15€" },
    { name: "Chorizo Parrillero", price: "4.90€ / 6€", desc: "Tapa / Ración" },
    { name: "Morcilla", price: "3.50€/ud" },
    { name: "Chistorra", price: "5.90€" },
    { name: "Parrillada Mixta", price: "20€" },
  ],
  pescado: [
    { name: "Churros de Pescado", price: "5€ / 8.90€", desc: "Tapa / Ración" },
    { name: "Calamares a la Romana", price: "6.90€ / 11.90€", desc: "Tapa / Ración" },
    { name: "Bacalao Encebollado", price: "12€" },
    { name: "Potas en Salsa", price: "7€ / 11€", desc: "Tapa / Ración" },
    { name: "Atún a la Plancha", price: "8.50€" },
    { name: "Atún al Mojo", price: "5.50€ / 9.50€", desc: "Tapa / Ración" },
    { name: "Chocos a la Plancha", price: "14€" },
  ],
  varios: [
    { name: "Pechuga a la Plancha", price: "8€" },
    { name: "Milanesa de Pollo", price: "8.90€" },
    { name: "Lágrimas de Pollo", price: "8.90€" },
    { name: "Carne Fiesta", price: "5.50€ / 8.50€", desc: "Tapa / Ración" },
    { name: "Carne con Papas", price: "5.50€ / 8.50€", desc: "Tapa / Ración" },
    { name: "Carne de Cabra", price: "7€ / 13€", desc: "Tapa / Ración" },
    { name: "Costilla, Papa y Piña", price: "12€" },
  ],
  bocadillos: [
    { name: "Bocadillo de Pollo", price: "—" },
    { name: "Bocadillo de Lomo", price: "—" },
    { name: "Bocadillo de Serrano", price: "—" },
    { name: "Bocadillo Mechada", price: "—" },
    { name: "Bocadillo Española", price: "—" },
    { name: "Bocadillo Francesa", price: "—" },
    { name: "Bocadillo Manchego", price: "—" },
    { name: "Bocadillo Queso Blanco", price: "—" },
    { name: "Bocadillo Mortadela", price: "—" },
    { name: "Bocadillo Jamón York", price: "—" },
    { name: "Bocadillo Salami", price: "—" },
    { name: "Bocadillo Bacon", price: "—" },
    { name: "Bocadillo Ternera", price: "—" },
    { name: "Bocadillo Pechuga", price: "—" },
    { name: "Bocadillo Cochino", price: "—" },
  ],
  postres: [
    { name: "Quesillo Canario", price: "3.50€" },
    { name: "Mousse de Chocolate", price: "3.50€" },
    { name: "Fruta de Temporada", price: "2.50€" },
  ],
  bebidas: [
    { name: "Vino de la Casa (jarra)", price: "3.50€" },
    { name: "Vino de la Casa (botella)", price: "6.00€" },
    { name: "Cerveza", price: "2.00€" },
    { name: "Refrescos", price: "1.50€" },
    { name: "Agua", price: "1.00€" },
  ],
};

const cartaFotos = [
  { src: "/carta/carta-hd.png", alt: "Carta del restaurante - alta resolución" },
  { src: "/carta/carta1.png", alt: "Carta del restaurante" },
  { src: "/carta/carta2.png", alt: "Carta - sección principal" },
  { src: "/carta/carta3.png", alt: "Carta - platos y precios" },
  { src: "/carta/carta4.png", alt: "Carta - menú del día" },
  { src: "/carta/carta5.png", alt: "Carta impresa - entrantes y tapas" },
  { src: "/carta/carta6.png", alt: "Carta - segunda sección" },
  { src: "/carta/carta7.png", alt: "Carta impresa - continuación" },
];

const platosFotos = [
  { src: "/platos/costilla.png", alt: "Costilla de cerdo con papas" },
  { src: "/platos/pimientos-chopitos.png", alt: "Pimientos de padrón y chopitos con mojos" },
  { src: "/platos/ensaladilla.png", alt: "Ensaladilla rusa" },
  { src: "/platos/morcilla-chorizo.png", alt: "Morcilla y chorizo con mojo" },
  { src: "/platos/carne-fiesta.png", alt: "Carne fiesta con salsa" },
  { src: "/platos/papas-morcilla.png", alt: "Papas con morcilla" },
  { src: "/platos/fiesta-completa.png", alt: "Mesa completa - platos de fiesta" },
  { src: "/platos/morcilla-tapa.png", alt: "Morcilla - tapa" },
  { src: "/platos/mousse-chocolate.png", alt: "Mousse de chocolate" },
];

function MenuList({ items }: { items: MenuItem[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item, idx) => (
        <motion.li
          key={idx}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.04 }}
          className="flex flex-col"
        >
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-base md:text-lg font-serif text-foreground">{item.name}</span>
            <div className="flex-1 border-b border-dotted border-border/60 mx-2 min-w-4"></div>
            <span className="text-base md:text-lg font-semibold text-primary whitespace-nowrap">{item.price}</span>
          </div>
          {item.desc && (
            <span className="text-xs text-muted-foreground mt-0.5 italic">{item.desc}</span>
          )}
        </motion.li>
      ))}
    </ul>
  );
}

function BocadillosList({ items }: { items: MenuItem[] }) {
  const names = items.map(i => i.name.replace("Bocadillo de ", "").replace("Bocadillo ", ""));
  return (
    <div>
      <p className="text-muted-foreground italic text-sm mb-6">
        Disponibles en bocadillo, pulga o sandwich. Consultar precios en local.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {names.map((name, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.04 }}
            className="bg-muted/40 border border-border/40 rounded-xl px-4 py-3 text-center"
          >
            <span className="text-sm md:text-base font-serif text-foreground">{name}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function PhotoGallery({ photos }: { photos: { src: string; alt: string }[] }) {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <>
      <p className="text-muted-foreground text-center mb-6 italic text-sm">
        Haz clic en cualquier foto para ampliarla
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {photos.map((foto, idx) => (
          <motion.button
            key={idx}
            data-testid={`gallery-foto-${idx}`}
            onClick={() => setLightbox(idx)}
            className="relative aspect-square rounded-xl overflow-hidden border-2 border-border/40 shadow-md hover:shadow-xl hover:border-primary/40 transition-all duration-300 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <img
              src={foto.src}
              alt={foto.alt}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
              <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" size={24} />
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <button
              data-testid="lightbox-close"
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors"
            >
              <X size={24} />
            </button>
            <motion.img
              key={lightbox}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              src={photos[lightbox].src}
              alt={photos[lightbox].alt}
              className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="absolute bottom-4 flex gap-2 flex-wrap justify-center">
              {photos.map((_, idx) => (
                <button
                  key={idx}
                  onClick={(e) => { e.stopPropagation(); setLightbox(idx); }}
                  className={`w-2 h-2 rounded-full transition-colors ${idx === lightbox ? "bg-primary" : "bg-white/40 hover:bg-white/60"}`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const tabs = [
  { value: "entrantes", label: "Entrantes" },
  { value: "brasa", label: "A la Brasa" },
  { value: "pescado", label: "Pescado" },
  { value: "varios", label: "Platos Varios" },
  { value: "bocadillos", label: "Bocadillos" },
  { value: "postres", label: "Postres" },
  { value: "bebidas", label: "Bebidas" },
];

export function Menu() {
  return (
    <section id="menu" className="py-24 md:py-32 bg-card relative">
      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-3">
            Parrilla, Humo y Buena Mesa
          </p>
          <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-4">La Carta</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Recetas tradicionales, porciones abundantes y precios honestos.
            El sabor que siempre vuelve.
          </p>
        </motion.div>

        <Tabs defaultValue="entrantes" className="w-full">
          <div className="flex justify-center mb-10 overflow-x-auto pb-2">
            <TabsList className="bg-background border flex-wrap h-auto p-1 rounded-xl justify-center shadow-sm gap-1 min-w-max">
              {tabs.map((tab) => (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  data-testid={`tab-${tab.value}`}
                  className="rounded-lg text-sm px-3 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground whitespace-nowrap"
                >
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          <div className="bg-background p-8 md:p-12 rounded-2xl shadow-xl border">
            <TabsContent value="entrantes" className="mt-0 focus-visible:outline-none">
              <MenuList items={menuData.entrantes} />
            </TabsContent>
            <TabsContent value="brasa" className="mt-0 focus-visible:outline-none">
              <MenuList items={menuData.brasa} />
            </TabsContent>
            <TabsContent value="pescado" className="mt-0 focus-visible:outline-none">
              <MenuList items={menuData.pescado} />
            </TabsContent>
            <TabsContent value="varios" className="mt-0 focus-visible:outline-none">
              <MenuList items={menuData.varios} />
            </TabsContent>
            <TabsContent value="bocadillos" className="mt-0 focus-visible:outline-none">
              <BocadillosList items={menuData.bocadillos} />
            </TabsContent>
            <TabsContent value="postres" className="mt-0 focus-visible:outline-none">
              <MenuList items={menuData.postres} />
            </TabsContent>
            <TabsContent value="bebidas" className="mt-0 focus-visible:outline-none">
              <MenuList items={menuData.bebidas} />
            </TabsContent>
          </div>
        </Tabs>

        {/* Galería de platos — siempre visible */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-2xl md:text-3xl font-serif text-foreground text-center mb-2">
            Algunos de Nuestros Platos
          </h3>
          <p className="text-muted-foreground text-center text-sm italic mb-8">
            Haz clic en cualquier foto para ampliarla
          </p>
          <PhotoGallery photos={platosFotos} />
        </motion.div>
      </div>
    </section>
  );
}
