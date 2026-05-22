import { motion } from 'motion/react';
import { Search, Target, Users, LayoutDashboard } from 'lucide-react';

const solutions = [
  {
    title: 'Recrutamento e Seleção',
    description: 'Conduzimos processos seletivos ágeis e abrangentes, identificando talentos qualificados tecnica e culturalmente com a sua empresa.',
    icon: Users,
  },
  {
    title: 'Assessment',
    description: 'Mapeamento de habilidades e perfis comportamentais para apoiar decisões seguras em processos de seleção e promoção interna.',
    icon: Search,
  },
  {
    title: 'Consultoria Estratégica em RH',
    description: 'Estruturamos a sua área de RH com processos eficientes de recrutamento e gestão de talentos. Criamos a base prática para sua empresa contratar melhor e desenvolver profissionais.',
    icon: LayoutDashboard,
  },
];

export function CorporateSolutions() {
  return (
    <section id="empresas" className="py-24 bg-brand-navy text-white relative">
      {/* Detalhe de fundo */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-navy-light rounded-bl-full opacity-50 blur-2xl"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:w-2/3"
        >
          <div className="text-brand-gold font-medium uppercase tracking-wider text-sm mb-3">Para Empresas</div>
          <h2 className="text-3xl md:text-4xl text-white mb-6">Soluções Corporativas</h2>
          <p className="text-white/70 text-lg leading-relaxed max-w-2xl">
            Trazemos eficiência e assertividade para o seu RH. Nossas soluções são desenhadas como um parceiro estratégico para impulsionar o seu negócio através de pessoas.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {solutions.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-brand-navy-light/50 backdrop-blur border border-white/10 rounded-2xl p-8 hover:bg-brand-navy-light transition-colors"
               >
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-brand-gold mb-6">
                  <Icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl text-white mb-4">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {item.description}
                </p>
               </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
}
