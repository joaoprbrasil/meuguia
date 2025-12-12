import { Accessibility, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer 
      id="ajuda" 
      className="bg-card border-t border-border py-12"
      role="contentinfo"
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <a href="#inicio" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">MG</span>
              </div>
              <div>
                <h2 className="text-lg font-bold text-primary leading-tight">Meu Guia</h2>
                <p className="text-xs text-muted-foreground -mt-0.5">Cidadão</p>
              </div>
            </a>
            <p className="text-sm text-muted-foreground">
              Facilitando o acesso aos serviços públicos para todos os cidadãos 
              de São Luís, Maranhão.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <a href="#inicio" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#servicos" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#chat" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Assistente Virtual
                </a>
              </li>
              <li>
                <a href="#mapa" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Mapa de Atendimentos
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>(98) 3232-0000</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>contato@meuguiacidadao.ma.gov.br</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>São Luís, Maranhão - Brasil</span>
              </li>
            </ul>
          </div>

          {/* Accessibility */}
          <div>
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <Accessibility className="w-5 h-5 text-primary" aria-hidden="true" />
              Acessibilidade
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              Este site foi desenvolvido seguindo as diretrizes de acessibilidade 
              WCAG 2.1 para garantir acesso a todos.
            </p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Alto contraste</li>
              <li>• Navegação por teclado</li>
              <li>• Compatível com leitores de tela</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center sm:text-left">
            © {new Date().getFullYear()} Meu Guia Cidadão. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4 text-sm">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Política de Privacidade
            </a>
            <span className="text-border">|</span>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
