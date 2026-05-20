import { Heart } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="hero-section min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
      
      {/* Hero content */}
      <div className="relative z-10 text-center container-padding max-w-4xl mx-auto animate-fade-in">
        {/* Professional photo */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden shadow-card bg-white p-2">
              <img 
                src="/uploads/luana-pontes.png"
                alt="Luana Pontes - Psicóloga Clínica"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            {/* Decorative heart icon */}
            <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-3 shadow-soft">
              <Heart className="w-6 h-6 text-primary fill-primary" />
            </div>
          </div>
        </div>

        {/* Name and title */}
        <div className="space-y-4 mb-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-dark">
            Luana Pontes
          </h1>
          <h2 className="text-xl md:text-2xl font-medium text-secondary-foreground">
            Psicóloga Clínica
          </h2>
        </div>

        {/* Inspiring phrase */}
        <div className="mb-12">
          <p className="text-lg md:text-xl font-light text-foreground/80 max-w-2xl mx-auto leading-relaxed">
            "Psicologia com empatia, escuta e transformação."
          </p>
        </div>

        {/* CTA button */}
        <div className="flex justify-center">
          <a 
            href="#agendamento"
            className="inline-flex items-center gap-2 btn-whatsapp text-white px-8 py-4 rounded-full font-medium text-lg"
          >
            Agendar Consulta
            <Heart className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* Floating elements for visual appeal */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-white/20 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-32 right-16 w-16 h-16 bg-primary-light/30 rounded-full blur-lg animate-pulse delay-300"></div>
      <div className="absolute top-1/2 left-20 w-12 h-12 bg-accent/40 rounded-full blur-md animate-pulse delay-700"></div>
    </section>
  );
};

export default HeroSection;