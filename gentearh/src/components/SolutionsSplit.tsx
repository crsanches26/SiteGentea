import { motion } from 'motion/react';
import { Building2, UserCircle } from 'lucide-react';

export function SolutionsSplit() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl">Soluções Sob Medida</h2>
          <div className="w-16 h-1 bg-brand-gold mx-auto mt-6 rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Card Empresas */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="bg-brand-offwhite rounded-3xl p-10 md:p-12 hover:shadow-lg transition-all duration-300 border border-transparent hover:border-brand-gold/20 flex flex-col items-start"
          >
            <div className="w-16 h-16 rounded-2xl bg-brand-navy flex items-center justify-center text-brand-gold mb-8 shadow-md">
              <Building2 size={32} strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl mb-4">Mais do que preencher vagas</h3>
            <p className="text-brand-graphite-light leading-relaxed mb-10 flex-grow">
              Alinhamos nossa estratégia à cultura da sua organização. Realizamos processos seletivos e hunting especializados para encontrar os profissionais que não apenas possuem a técnica, mas que compartilharão do mesmo propósito, reduzindo o turnover e acelerando resultados.
            </p>
            <a
              href="#empresas"
              className="inline-flex font-medium text-brand-navy hover:text-brand-gold transition-colors items-center group uppercase tracking-wider text-sm"
            >
              VER SOLUÇÕES CORPORATIVAS
              <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </motion.div>

          {/* Card Candidatos */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="bg-brand-ivory border border-gray-200/60 rounded-3xl p-10 md:p-12 hover:shadow-lg transition-all duration-300 hover:border-brand-gold/20 flex flex-col items-start relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-champagne rounded-bl-full -z-10 opacity-50"></div>
            <div className="w-16 h-16 rounded-2xl bg-brand-gold flex items-center justify-center text-white mb-8 shadow-md">
              <UserCircle size={32} strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl mb-4">Enxergamos seu potencial</h3>
            <p className="text-brand-graphite-light leading-relaxed mb-10 flex-grow">
              Sua carreira merece protagonismo. Oferecemos serviços personalizados para estruturar sua trajetória profissional, aprimorar sua apresentação ao mercado e prepará-lo para os processos seletivos mais exigentes com foco e confiança.
            </p>
            <a
              href="#candidatos"
              className="inline-flex font-medium text-brand-navy hover:text-brand-gold transition-colors items-center group uppercase tracking-wider text-sm"
            >
              VER SERVIÇOS
              <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
