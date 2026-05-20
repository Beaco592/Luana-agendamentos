import { Brain, Heart, Users, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const AboutSection = () => {
  const services = [
    {
      icon: Brain,
      title: "Terapia Individual",
      description: "Acompanhamento personalizado para questões pessoais, ansiedade, depressão e crescimento emocional."
    },
    {
      icon: Heart,
      title: "Acolhimento Empático", 
      description: "Ambiente seguro e acolhedor onde você pode se expressar livremente sem julgamentos."
    },
    {
      icon: Users,
      title: "Atendimento Flexível",
      description: "Sessões presenciais e online adaptadas à sua rotina e necessidades específicas."
    },
    {
      icon: Shield,
      title: "Sigilo Profissional",
      description: "Total confidencialidade e ética profissional em todos os atendimentos realizados."
    }
  ];

  return (
    <section className="section-spacing bg-white">
      <div className="container mx-auto container-padding max-w-6xl">
        {/* Section header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-6">
            Cuidado Emocional com Dedicação
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            A psicologia é uma jornada de autoconhecimento e transformação. 
            Aqui você encontrará um espaço seguro para explorar seus sentimentos, 
            superar desafios e descobrir seu potencial de crescimento pessoal.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="card-gradient border-0 shadow-card hover:shadow-soft transition-all duration-300 hover:scale-105 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 text-center space-y-4">
                <div className="flex justify-center">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-primary-dark">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16 animate-scale-in">
          <div className="bg-gradient-hero rounded-2xl p-8 md:p-12 shadow-card">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Pronta para sua transformação?
            </h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              O primeiro passo é sempre o mais importante. Agende uma consulta e 
              comece sua jornada de autoconhecimento e bem-estar emocional.
            </p>
            <a 
              href="#agendamento"
              className="inline-flex items-center gap-2 bg-white text-primary-dark px-8 py-4 rounded-full font-semibold hover:bg-white/90 transition-all duration-300 hover:scale-105 shadow-button"
            >
              Começar Agora
              <Heart className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;