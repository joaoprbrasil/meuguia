import { 
  FileText, 
  Heart, 
  GraduationCap, 
  Building2, 
  Car, 
  Users,
  ArrowRight,
  CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: FileText,
    title: "Documentos",
    description: "RG, CPF, Certidões e outros documentos essenciais",
    items: ["RG - 1ª e 2ª via", "CPF", "Certidão de Nascimento"],
    color: "bg-primary",
  },
  {
    icon: Heart,
    title: "Benefícios Sociais",
    description: "Programas de assistência e transferência de renda",
    items: ["Bolsa Família", "BPC/LOAS", "Auxílio Brasil"],
    color: "bg-primary",
  },
  {
    icon: GraduationCap,
    title: "Educação",
    description: "Matrículas, bolsas de estudo e programas educacionais",
    items: ["Matrícula Escolar", "PROUNI", "FIES"],
    color: "bg-primary",
  },
  {
    icon: Building2,
    title: "Saúde",
    description: "Agendamentos, vacinas e serviços de saúde pública",
    items: ["Cartão SUS", "Vacinas", "Consultas"],
    color: "bg-primary",
  },
  {
    icon: Car,
    title: "Veículos",
    description: "CNH, licenciamento e serviços do DETRAN",
    items: ["CNH", "IPVA", "Licenciamento"],
    color: "bg-primary",
  },
  {
    icon: Users,
    title: "Trabalho",
    description: "Carteira de trabalho, seguro-desemprego e INSS",
    items: ["Carteira de Trabalho", "INSS", "Seguro-Desemprego"],
    color: "bg-primary",
  },
];

const ServicesSection = () => {
  const scrollToChat = () => {
    document.getElementById("chat")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section 
      id="servicos" 
      className="py-16 md:py-24 bg-card"
      aria-labelledby="services-heading"
    >
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 
            id="services-heading"
            className="text-2xl md:text-3xl font-bold text-foreground mb-3"
          >
            Serviços mais procurados
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Acesse rapidamente informações sobre os serviços públicos mais 
            utilizados pelos cidadãos de São Luís.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          {services.map((service) => (
            <article
              key={service.title}
              className="group bg-primary-light/50 hover:bg-primary-light rounded-2xl p-6 transition-all duration-300 hover:shadow-soft cursor-pointer"
              onClick={scrollToChat}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && scrollToChat()}
              aria-label={`Saiba mais sobre ${service.title}`}
            >
              <div className="flex items-start gap-4">
                <div className={`${service.color} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-6 h-6 text-primary-foreground" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {service.description}
                  </p>
                  <ul className="space-y-1.5" aria-label={`Serviços de ${service.title}`}>
                    {service.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-foreground/80">
                        <CheckCircle className="w-3.5 h-3.5 text-primary flex-shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-border/50 flex items-center justify-between">
                <span className="text-sm font-medium text-primary">
                  Saiba mais
                </span>
                <ArrowRight 
                  className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" 
                  aria-hidden="true"
                />
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button variant="outline" size="lg" onClick={scrollToChat}>
            Perguntar ao assistente
            <ArrowRight className="w-4 h-4 ml-1" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
