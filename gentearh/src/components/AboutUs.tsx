import { motion } from 'motion/react';
import { Target, Heart, CheckCircle2 } from 'lucide-react';

export function AboutUs() {
  return (
    <section id="quem-somos" className="py-24 bg-brand-ivory relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <div className="text-brand-gold font-medium uppercase tracking-wider text-sm mb-3">Quem Somos</div>
          <h2 className="text-3xl md:text-5xl max-w-3xl mx-auto leading-tight">
            A evolução do RH: inteligência digital com essência humana.
          </h2>
          <div className="w-16 h-1 bg-brand-gold mx-auto mt-8 rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-brand-graphite-light leading-relaxed text-lg"
          >
            <p>
              A genteaRH é uma consultoria de Recursos Humanos focada em soluções de Recrutamento e Seleção. Surgimos para responder às dores de empresas que precisam crescer com agilidade, mas não querem perder a sensibilidade no caminho.
            </p>
            <p>
              Para nós, a tecnologia deve servir para aproximar pessoas, não para distanciá-las. Por isso, desenhamos um ecossistema de contratação que une o melhor dos dois mundos.
            </p>
            <p className="font-medium text-brand-navy pt-2">
              Não somos apenas fornecedores; somos parceiros estratégicos de crescimento. Transformamos a busca pelo profissional ideal em uma experiência leve, eficiente e altamente assertiva.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="grid gap-6"
          >
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex gap-4 items-start">
              <div className="w-12 h-12 rounded-xl bg-brand-offwhite flex shrink-0 items-center justify-center text-brand-gold">
                <Target size={24} />
              </div>
              <div>
                <h3 className="text-xl font-serif text-brand-navy mb-2">Processos Inteligentes</h3>
                <p className="text-brand-graphite-light">
                  Triagem otimizada, uso de dados estratégicos e agilidade para que a sua empresa não perca tempo nem talentos para a concorrência.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex gap-4 items-start">
              <div className="w-12 h-12 rounded-xl bg-brand-offwhite flex shrink-0 items-center justify-center text-brand-gold">
                <Heart size={24} />
              </div>
              <div>
                <h3 className="text-xl font-serif text-brand-navy mb-2">Experiência Humanizada</h3>
                <p className="text-brand-graphite-light">
                  Cuidamos da jornada do candidato do início ao fim. Acreditamos que um processo seletivo acolhedor fortalece a marca empregadora dos nossos clientes.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
