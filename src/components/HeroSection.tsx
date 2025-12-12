import { ArrowRight, MessageCircle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const scrollToChat = () => {
    document.getElementById("chat")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section 
      id="inicio" 
      className="pt-24 md:pt-32 pb-16 md:pb-24"
      aria-labelledby="hero-heading"
    >
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-light rounded-full mb-6 animate-fade-in-up">
            <CheckCircle className="w-4 h-4 text-primary" aria-hidden="true" />
            <span className="text-sm font-medium text-primary">
              Plataforma oficial de serviços públicos
            </span>
          </div>

          {/* Main Heading */}
          <h1 
            id="hero-heading"
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 animate-fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            Serviços públicos{" "}
            <span className="text-primary">descomplicados</span>{" "}
            para você
          </h1>

          {/* Description */}
          <p 
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Encontre informações sobre documentos, benefícios sociais e serviços 
            governamentais em São Luís. Nosso assistente virtual está pronto para ajudar.
          </p>

          {/* CTA Buttons */}
          <div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <Button 
              size="xl" 
              onClick={scrollToChat}
              className="w-full sm:w-auto group"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              Iniciar conversa
              <ArrowRight 
                className="w-5 h-5 transition-transform group-hover:translate-x-1" 
                aria-hidden="true" 
              />
            </Button>
            <Button 
              variant="outline" 
              size="xl"
              className="w-full sm:w-auto"
              asChild
            >
              <a href="#servicos">Ver serviços disponíveis</a>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div 
            className="mt-12 pt-8 border-t border-border animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            <p className="text-sm text-muted-foreground mb-4">
              Milhares de cidadãos já utilizaram nossa plataforma
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-foreground">50+</p>
                  <p className="text-xs text-muted-foreground">Serviços</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-foreground">24/7</p>
                  <p className="text-xs text-muted-foreground">Disponível</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <div className="text-left">
                  <p className="font-bold text-foreground">100%</p>
                  <p className="text-xs text-muted-foreground">Gratuito</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
