import { motion } from 'motion/react';
import { Send } from 'lucide-react';

export function ContactForm() {
  return (
    <section id="contato" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl">Fale Conosco</h2>
          <p className="text-brand-graphite-light mt-4 max-w-lg mx-auto">
            Envie-nos uma mensagem e retornaremos em breve.
          </p>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ delay: 0.1 }}
           className="bg-gray-200 rounded-3xl p-8 md:p-12 shadow-md border border-gray-300"
        >
          <form 
            action="https://formspree.io/f/mirelemoraes@gentearh.com.br" 
            method="POST" 
            className="space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-brand-graphite">Nome Completo</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  required
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all"
                  placeholder="Seu nome"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-brand-graphite">E-mail</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  required
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all"
                  placeholder="Seu melhor e-mail"
                />
              </div>
            </div>
            
             <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-brand-graphite">Mensagem</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows={5}
                  required
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all resize-none"
                  placeholder="Como podemos te ajudar?"
                ></textarea>
              </div>

              <div className="text-right pt-4">
                 <button 
                  type="submit"
                  className="inline-flex items-center justify-center bg-brand-gold hover:bg-brand-gold-hover text-white px-8 py-3 rounded-full font-medium transition-colors cursor-pointer"
                 >
                   Enviar Mensagem
                   <Send size={18} className="ml-2" />
                 </button>
              </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
