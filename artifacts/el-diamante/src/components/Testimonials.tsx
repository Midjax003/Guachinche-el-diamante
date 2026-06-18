import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    text: "Nos llevó la primera vez a entrar el aroma a brasa cada vez que pasábamos por delante. Y no nos equivocamos. Ya hemos repetido varias veces, en pareja, en familia... El trato excelente. Comida excelente. El quesillo un vicio.",
    author: "M.A.",
    badge: "Guía Local · 44 reseñas",
    stars: 5,
  },
  {
    text: "Excelente atención. Comenzamos con un queso asado riquísimo, acompañados con un buen vino tinto y blanco. Las carnes cocinadas en su punto, jugosas, tiernas, debidamente saladas con sal gruesa. Una experiencia muy recomendable.",
    author: "Nelson José S.V.",
    badge: "Guía Local · 17 reseñas",
    stars: 5,
  },
  {
    text: "Me encantó la comida, muy rica la carne, el queso asado y la batata con almogrote. Y la atención maravillosa — Antonio nos recomendó y nos hizo sentir como en nuestra casa. Recomendado 100 x 100. Ganas de volver ya.",
    author: "Pilar Alvarez",
    badge: "Guía Local · 22 reseñas",
    stars: 5,
  },
  {
    text: "Trato inmejorable. Decidimos celebrar el cumpleaños de nuestro hijo en familia. En lugar de tarta prefirió el quesillo y lo hicieron bajo petición. Toda la familia quedó encantada. Mil gracias.",
    author: "Reservas Apellido",
    badge: "Google Reviews",
    stars: 5,
  },
  {
    text: "Raciones grandes y completas, precios competitivos, platos servidos con rapidez y con orden — para mí es de lo más importante. Personal atento y espacio amplio.",
    author: "Ivan Fariña",
    badge: "Google Reviews",
    stars: 5,
  },
  {
    text: "Excelente la comida. Pedimos una parrilla mixta y estaba super buena, 10/10. Los chicos excelentes con el servicio. Ambiente agradable, fresco y cómodo. Lo recomiendo 1000% y los mojos rojo y verde, brutales.",
    author: "Johan Butron",
    badge: "Google Reviews",
    stars: 5,
  },
  {
    text: "Fuimos un grupo de 32 personas a celebrar el cumpleaños de mi madre y se portaron genial desde el primer momento. La comida, el servicio y el precio estuvieron genial. Lo recomiendo al 100 por 100.",
    author: "Barbara Ana A.Q.",
    badge: "Google Reviews",
    stars: 5,
  },
  {
    text: "Atención maravillosa, currantes, atentos y comida con una relación precio-calidad excelente. Voy un fin de semana sí y otro no. Amplia carta y cocina hasta las 23 horas. Lo recomiendo 100%.",
    author: "Atti Afonso Ramos",
    badge: "Google Reviews",
    stars: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      ></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif mb-4">
            Lo Que Dicen de Nosotros
          </h2>
          <div className="w-16 h-1 bg-white/30 rounded-full mx-auto mb-4"></div>
          <p className="text-white/70 text-lg">
            Más de 370 reseñas en Google · Valoración 4,1
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              data-testid={`testimonial-${idx}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 4) * 0.1 }}
              className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 relative flex flex-col"
            >
              <Quote className="w-8 h-8 text-white/20 absolute top-5 right-5" />

              <Stars count={testimonial.stars} />

              <p className="text-base leading-relaxed my-4 flex-1 text-white/90">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-white/15">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold text-base flex-shrink-0">
                  {testimonial.author.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="font-serif font-medium text-sm leading-tight truncate">
                    {testimonial.author}
                  </p>
                  <p className="text-white/50 text-xs mt-0.5">{testimonial.badge}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="https://g.co/kgs/el-diamante-laguna"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="link-google-reviews"
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-3 rounded-full text-sm font-medium transition-colors duration-200"
          >
            Ver todas las reseñas en Google
          </a>
        </motion.div>
      </div>
    </section>
  );
}
