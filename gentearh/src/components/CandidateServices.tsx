import { motion } from 'motion/react';
import { FileText, Linkedin, MessageSquare, Check } from 'lucide-react';

const services = [
  {
    title: 'Currículo',
    subtitle: 'Destaque sua trajetória com clareza',
    description: 'Transformamos sua trajetória em um currículo estratégico que destaca o seu valor.',
    icon: FileText,
  },
  {
    title: 'LinkedIn',
    subtitle: 'Seja encontrado pelas oportunidades certas',
    description: 'Otimizamos o seu perfil para aumentar sua visibilidade a atrair as melhores oportunidades.',
    icon: Linkedin,
  },
  {
    title: 'Entrevista',
    subtitle: 'Comunique sua trajetória com confiança',
    description: 'Preparação prática para você se comunicar com clareza, confiança e autenticidade.',
    icon: MessageSquare,
  },
];

export function CandidateServices() {
  return (
    <section id="candidatos" className="py-24 bg-brand-navy relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <div className="text-brand-gold font-medium uppercase tracking-wider text-sm mb-3">Para Candidatos</div>
          <h2 className="text-3xl md:text-4xl text-white">Serviços para impulsionar sua carreira</h2>
          <div className="w-16 h-1 bg-brand-gold mx-auto mt-6 rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
               <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow group flex flex-col"
               >
                <div className="w-12 h-12 bg-brand-champagne rounded-xl flex items-center justify-center text-brand-gold mb-6 group-hover:scale-110 transition-transform">
                  <Icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl mb-1">{service.title}</h3>
                <p className="text-xs font-semibold text-brand-gold mb-4 uppercase tracking-wide">
                  {service.subtitle}
                </p>
                <p className="text-brand-graphite-light text-sm leading-relaxed flex-grow">
                  {service.description}
                </p>
               </motion.div>
            )
          })}
        </div>

        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mt-6 bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm flex flex-col md:flex-row"
        >
           <div className="md:w-1/2 p-8 md:p-12 bg-brand-champagne/30 flex flex-col justify-center">
             <h3 className="text-2xl md:text-3xl mb-2 font-serif text-brand-navy">Assessoria de Carreira</h3>
             <p className="text-sm font-semibold text-brand-gold mb-4 uppercase tracking-wide">Uma estratégia completa para a sua próxima conquista</p>
             <p className="text-brand-graphite-light leading-relaxed">
               Planejamento estruturado para profissionais que desejam crescer, fazer transição de carreira ou se recolocar no mercado com direção e confiança.
             </p>
           </div>
           
           <div className="md:w-1/2 p-8 md:p-12 bg-white flex flex-col justify-center border-t md:border-t-0 md:border-l border-gray-100">
             <div className="w-full rounded-xl border border-gray-100 overflow-hidden shadow-sm">
               <table className="w-full text-left border-collapse bg-white">
                 <thead>
                   <tr className="bg-brand-navy">
                     <th className="font-semibold text-brand-gold text-sm uppercase tracking-wider py-4 px-6 border-b border-brand-navy w-1/3">Pilar</th>
                     <th className="font-semibold text-brand-gold text-sm uppercase tracking-wider py-4 px-6 border-b border-brand-navy">Objetivo</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-white/10">
                   {[
                     { pilar: "Clareza", objetivo: "Entender trajetória e direção" },
                     { pilar: "Identidade", objetivo: "Reconhecer diferenciais" },
                     { pilar: "Posicionamento", objetivo: "Construir presença profissional" },
                     { pilar: "Comunicação", objetivo: "Transformar experiência em narrativa" },
                     { pilar: "Estratégia", objetivo: "Movimentar-se no mercado" }
                   ].map((item, i) => {
                     const isLighter = item.pilar === "Identidade" || item.pilar === "Comunicação";
                     const bgClass = isLighter ? "bg-[#235378]" : "bg-[#1C4869]";
                     const hoverClass = isLighter ? "hover:bg-[#2A5C84]" : "hover:bg-[#235378]";
                     
                     return (
                     <tr key={i} className={`${bgClass} ${hoverClass} transition-colors group`}>
                       <td className="py-4 px-6 font-medium text-white text-sm align-top relative">
                         <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-gold opacity-0 group-hover:opacity-100 transition-opacity"></div>
                         {item.pilar}
                       </td>
                       <td className="py-4 px-6 text-brand-ivory text-sm align-top">{item.objetivo}</td>
                     </tr>
                     );
                   })}
                 </tbody>
               </table>
             </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
}
