import { Linkedin, MessageCircle, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-brand-navy text-white pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 mb-12">
        {/* Coluna 1: Logo */}
        <div className="col-span-1 md:col-span-1">
          <div className="text-3xl font-serif font-bold text-white mb-4">
            gentea<span className="text-brand-gold">RH</span>
          </div>
          <p className="text-white/60 text-sm max-w-xs">
            Consultoria especializada em unir talentos aos melhores propósitos corporativos, com foco na humanização.
          </p>
        </div>

        {/* Coluna 2: Links */}
        <div className="col-span-1">
          <h4 className="font-serif text-lg mb-6 text-brand-gold">Soluções</h4>
          <ul className="space-y-3">
            <li>
              <a href="#empresas" className="text-white/70 hover:text-brand-gold transition-colors text-sm uppercase tracking-wider">
                Ver Soluções Corporativas
              </a>
            </li>
            <li>
              <a href="#candidatos" className="text-white/70 hover:text-brand-gold transition-colors text-sm uppercase tracking-wider">
                Ver Serviços
              </a>
            </li>
            <li>
              <a href="#contato" className="text-white/70 hover:text-brand-gold transition-colors text-sm uppercase tracking-wider">
                Contato
              </a>
            </li>
          </ul>
        </div>

        {/* Coluna 3: Contato */}
        <div className="col-span-1">
          <h4 className="font-serif text-lg mb-6 text-brand-gold">Fale Conosco</h4>
          <ul className="space-y-3 text-white/70 text-sm">
            <li>
              <a href="https://wa.me/5511940388824" target="_blank" rel="noopener noreferrer" className="hover:text-brand-gold transition-colors">
                +55 11 94038-8824
              </a>
            </li>
          </ul>
        </div>

        {/* Coluna 4: Social */}
        <div className="col-span-1">
           <h4 className="font-serif text-lg mb-6 text-brand-gold">Redes Sociais</h4>
           <div className="flex space-x-4">
             <a 
               href="https://www.linkedin.com/in/mirelemoraes" 
               target="_blank" 
               rel="noopener noreferrer"
               className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-gold transition-colors text-white"
               aria-label="LinkedIn"
             >
                <Linkedin size={18} />
             </a>
             <a 
               href="https://wa.me/5511940388824" 
               target="_blank" 
               rel="noopener noreferrer"
               className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-gold transition-colors text-white"
               aria-label="WhatsApp"
             >
                <MessageCircle size={18} />
             </a>
             <a 
               href="#" 
               target="_blank" 
               rel="noopener noreferrer"
               className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-gold transition-colors text-white"
               aria-label="Instagram"
             >
                <Instagram size={18} />
             </a>
           </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-white/10 text-sm text-white/50">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="md:flex-1 text-center md:text-left">&copy; {new Date().getFullYear()} genteaRH. Todos os direitos reservados.</p>
          <p className="md:flex-1 text-center text-white/40">by Carlos Sanches</p>
          <p className="md:flex-1 text-center md:text-right">Desenvolvido com excelência</p>
        </div>
      </div>
    </footer>
  );
}
