import { useState } from "react";
import { Calendar, Clock, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface FormData {
  name: string;
  date: string;
  time: string;
  type: string;
}

const AppointmentForm = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    date: "",
    time: "",
    type: ""
  });

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
  };

  const formatTime = (timeString: string) => {
    if (!timeString) return "";
    return timeString;
  };

  const generateWhatsAppMessage = () => {
    const message = `Olá!
Meu nome é ${formData.name} e gostaria de agendar uma sessão com a psicóloga Luana Pontes:
📅 Data: ${formatDate(formData.date)}
⏰ Horário: ${formatTime(formData.time)}
📍 Tipo de atendimento: ${formData.type}`;

    return encodeURIComponent(message);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.date || !formData.time || !formData.type) {
      alert("Por favor, preencha todos os campos antes de continuar.");
      return;
    }

    const message = generateWhatsAppMessage();
    const whatsappUrl = `https://wa.me/5582999999999?text=${message}`;
    
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="agendamento" className="section-spacing bg-secondary/30">
      <div className="container mx-auto container-padding max-w-2xl">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-4">
            Agende sua Consulta
          </h2>
          <p className="text-muted-foreground text-lg">
            Dê o primeiro passo em direção ao seu bem-estar emocional
          </p>
        </div>

        <Card className="card-gradient shadow-card border-0 animate-scale-in">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-primary-dark">
              Agendamento Online
            </CardTitle>
            <CardDescription className="text-base">
              Preencha os dados abaixo e seja redirecionado para o WhatsApp
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Nome completo */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-primary-dark font-medium">
                  Nome Completo
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Digite seu nome completo"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="rounded-lg border-primary/20 focus:border-primary focus:ring-primary/20"
                  required
                />
              </div>

              {/* Data da sessão */}
              <div className="space-y-2">
                <Label htmlFor="date" className="text-primary-dark font-medium flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Data da Sessão
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleInputChange("date", e.target.value)}
                  className="rounded-lg border-primary/20 focus:border-primary focus:ring-primary/20"
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              {/* Horário */}
              <div className="space-y-2">
                <Label htmlFor="time" className="text-primary-dark font-medium flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Horário
                </Label>
                <Input
                  id="time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => handleInputChange("time", e.target.value)}
                  className="rounded-lg border-primary/20 focus:border-primary focus:ring-primary/20"
                  required
                />
              </div>

              {/* Tipo de atendimento */}
              <div className="space-y-2">
                <Label className="text-primary-dark font-medium flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Tipo de Atendimento
                </Label>
                <Select 
                  value={formData.type} 
                  onValueChange={(value) => handleInputChange("type", value)}
                  required
                >
                  <SelectTrigger className="rounded-lg border-primary/20 focus:border-primary focus:ring-primary/20">
                    <SelectValue placeholder="Selecione o tipo de atendimento" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Online">Online</SelectItem>
                    <SelectItem value="Presencial">Presencial</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Botão de agendamento */}
              <Button
                type="submit"
                className="w-full btn-whatsapp text-white font-medium py-6 rounded-lg text-lg flex items-center justify-center gap-3"
              >
                <MessageCircle className="w-5 h-5" />
                Agendar via WhatsApp
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default AppointmentForm;