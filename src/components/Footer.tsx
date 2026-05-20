import { Phone, Mail, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary-dark text-white section-spacing">
      <div className="container mx-auto container-padding max-w-4xl">
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Contact information */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <Heart className="w-5 h-5 fill-white" />
              Contato
            </h3>
            <div className="space-y-3">
              <a 
                href="https://wa.me/5582999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/90 hover:text-white transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>(82) 99999-9999</span>
              </a>
              <a 
                href="mailto:contato@luanapontespsi.com.br"
                className="flex items-center gap-3 text-white/90 hover:text-white transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>contato@luanapontespsi.com.br</span>
              </a>
            </div>
          </div>

          {/* About section */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Sobre</h3>
            <p className="text-white/80 leading-relaxed">
              Psicóloga clínica dedicada ao cuidado emocional e bem-estar mental. 
              Oferecendo atendimento personalizado com empatia e profissionalismo.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 pt-8">
          <div className="text-center">
            <p className="text-white/80 mb-4">
              © 2025 - Luana Pontes | Psicologia que acolhe, cuida e transforma.
            </p>
            
            {/* Professional registration info */}
            <p className="text-sm text-white/60">
              CRP: 00000/00 - Registro profissional junto ao Conselho Regional de Psicologia
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;