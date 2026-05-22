import { motion } from 'motion/react';

export function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 md:pt-40 md:pb-32 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl leading-tight">
            Conectando o <span className="text-brand-gold italic">Talento Humano</span> ao Objetivo Corporativo.
          </h1>
          <p className="text-lg text-brand-graphite-light max-w-lg leading-relaxed pt-2">
            A consultoria genteaRH nasceu com o propósito de humanizar as relações de trabalho. Mais do que preencher vagas, conectamos valores, culturas e aspirações para criar times de alta performance.
          </p>
          <div className="border-l-4 border-brand-gold pl-4 mt-4">
            <p className="text-brand-graphite italic text-lg leading-relaxed">
              "Na genteaRH, o nosso negócio é gente. E gente é o que faz a diferença real em qualquer organização",
            </p>
            <p className="font-serif text-brand-navy font-medium mt-2">
              - Mirele Moraes , Head & Founder.
            </p>
          </div>
          <div className="pt-6 flex flex-col sm:flex-row gap-4">
             <a
              href="#empresas"
              className="inline-flex justify-center items-center bg-brand-navy hover:bg-brand-navy-light text-brand-ivory px-8 py-3.5 rounded-full font-medium transition-colors"
            >
              Soluções Corporativas
            </a>
            <a
              href="#candidatos"
              className="inline-flex justify-center items-center bg-brand-gold hover:bg-brand-gold-hover text-brand-ivory px-8 py-3.5 rounded-full font-medium transition-colors"
            >
              Para Candidatos
            </a>
          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative"
        >
          {/* Decorative element behind image */}
          <div className="absolute -inset-4 bg-brand-champagne rounded-full -z-10 transform translate-x-4 translate-y-4"></div>
          <div className="aspect-square overflow-hidden rounded-full shadow-xl border border-white/50 relative max-w-md mx-auto">
            <img 
              src="https://i.ibb.co/SFx4xFk/Mirele-Site-Original-2.png" 
              alt="Mirele Moraes - Head & Founder" 
              className="object-cover w-full h-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
