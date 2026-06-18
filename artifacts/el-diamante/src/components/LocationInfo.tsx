import { motion } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";

export function LocationInfo() {
  return (
    <section id="location" className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 bg-card rounded-3xl overflow-hidden shadow-xl border">
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <h2 className="text-4xl font-serif text-foreground mb-8">Ven a Visitarnos</h2>
            
            <ul className="space-y-8">
              <li className="flex items-start gap-4">
                <div className="mt-1 bg-primary/10 p-3 rounded-full text-primary">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg mb-1">Dirección</h4>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Cam. San Bartolomé de Geneto, 214,<br />
                    38296 La Laguna,<br />
                    Santa Cruz de Tenerife
                  </p>
                </div>
              </li>
              
              <li className="flex items-start gap-4">
                <div className="mt-1 bg-primary/10 p-3 rounded-full text-primary">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg mb-1">Horario</h4>
                  <p className="text-muted-foreground text-lg">
                    Abierto todos los días<br />
                    De 6:00 a 24:00
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="mt-1 bg-primary/10 p-3 rounded-full text-primary">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg mb-1">Teléfono</h4>
                  <a href="tel:+34822105830" className="text-primary text-xl font-bold hover:underline">
                    822 10 58 30
                  </a>
                </div>
              </li>
            </ul>
          </div>
          
          <div className="min-h-[400px] lg:min-h-full relative bg-muted">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.653457597954!2d-16.3150244!3d28.4600259!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc41cc5d81cb4e4b%3A0x6b24d78ccf09b537!2sCam.%20San%20Bartolom%C3%A9%20de%20Geneto%2C%20214%2C%2038296%20San%20Crist%C3%B3bal%20de%20La%20Laguna%2C%20Santa%20Cruz%20de%20Tenerife%2C%20Spain!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
              className="absolute inset-0 w-full h-full border-0" 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa de ubicación Guachinche El Diamante"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
