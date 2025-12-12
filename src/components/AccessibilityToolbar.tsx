import { useState, useEffect } from "react";
import { 
  Accessibility, 
  Type, 
  Sun, 
  Moon, 
  ZapOff, 
  X,
  Eye
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const AccessibilityToolbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [isLargeText, setIsLargeText] = useState(false);
  const [isReduceMotion, setIsReduceMotion] = useState(false);

  // Aplica as classes no HTML root quando os estados mudam
  useEffect(() => {
    const root = document.documentElement;
    
    if (isHighContrast) root.classList.add('high-contrast');
    else root.classList.remove('high-contrast');

    if (isLargeText) root.classList.add('large-text');
    else root.classList.remove('large-text');

    if (isReduceMotion) root.classList.add('reduce-motion');
    else root.classList.remove('reduce-motion');

  }, [isHighContrast, isLargeText, isReduceMotion]);

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-2">
      
      {/* Menu Expandido */}
      {isOpen && (
        <div 
          className="bg-card border-2 border-primary p-4 rounded-xl shadow-2xl flex flex-col gap-3 min-w-[200px] mb-2 animate-fade-in-up"
          role="dialog"
          aria-label="Opções de Acessibilidade"
        >
          <div className="flex justify-between items-center mb-2 border-b pb-2">
            <h3 className="font-bold text-foreground flex items-center gap-2">
              <Accessibility className="w-5 h-5" /> Acessibilidade
            </h3>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-6 w-6" 
              onClick={() => setIsOpen(false)}
              aria-label="Fechar menu de acessibilidade"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <TooltipProvider>
            
            {/* Botão Texto Grande */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Texto Maior</span>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant={isLargeText ? "default" : "outline"}
                    size="sm"
                    onClick={() => setIsLargeText(!isLargeText)}
                    aria-pressed={isLargeText}
                    className="w-12"
                  >
                    <Type className="w-4 h-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="left">Aumentar tamanho da fonte</TooltipContent>
              </Tooltip>
            </div>

            {/* Botão Alto Contraste */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Alto Contraste</span>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant={isHighContrast ? "default" : "outline"}
                    size="sm"
                    onClick={() => setIsHighContrast(!isHighContrast)}
                    aria-pressed={isHighContrast}
                    className="w-12"
                  >
                    {isHighContrast ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="left">Alternar cores de alto contraste</TooltipContent>
              </Tooltip>
            </div>

            {/* Botão Reduzir Movimento */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Sem Animações</span>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant={isReduceMotion ? "default" : "outline"}
                    size="sm"
                    onClick={() => setIsReduceMotion(!isReduceMotion)}
                    aria-pressed={isReduceMotion}
                    className="w-12"
                  >
                    <ZapOff className="w-4 h-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="left">Parar animações do site</TooltipContent>
              </Tooltip>
            </div>
          </TooltipProvider>

          <div className="mt-2 text-[10px] text-muted-foreground text-center">
            Pressione TAB para navegar
          </div>
        </div>
      )}

      {/* Botão Flutuante Principal */}
      <Button
        size="xl"
        className={`rounded-full w-14 h-14 shadow-lg border-2 border-white ${isOpen ? 'bg-primary text-primary-foreground' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Abrir menu de acessibilidade"
        aria-expanded={isOpen}
      >
        <Accessibility className="w-8 h-8" />
      </Button>
    </div>
  );
};

export default AccessibilityToolbar;