import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const ChatBot = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Olá! 👋 Sou o assistente virtual do Meu Guia Cidadão. Como posso ajudar você hoje? Posso informar sobre documentos, benefícios sociais, ou encontrar postos de atendimento em São Luís.",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  /**
   * Sends a message to the AI backend
   * @placeholder - Replace with actual API integration
   */
  const sendMessage = async (message: string): Promise<string> => {
    // PLACEHOLDER: Integração com API de IA
    // Substitua este código pela chamada real à sua API
    // Exemplo:
    // const response = await fetch('/api/chat', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ message }),
    // });
    // const data = await response.json();
    // return data.response;

    // Simulação de resposta para demonstração
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes("rg") || lowerMessage.includes("identidade")) {
      return "Para tirar a primeira via do RG, você precisa:\n\n✅ Certidão de nascimento (original)\n✅ Comprovante de residência\n✅ CPF (se tiver)\n\n📍 Postos de atendimento em São Luís:\n• Viva Cidadão - Shopping São Luís\n• Viva Cidadão - Shopping da Ilha\n\nDeseja que eu encontre o posto mais próximo de você?";
    }
    
    if (lowerMessage.includes("bolsa") || lowerMessage.includes("benefício")) {
      return "O Bolsa Família é um programa de transferência de renda. Para se cadastrar:\n\n✅ Procure o CRAS mais próximo\n✅ Leve RG, CPF e comprovante de residência\n✅ Informações sobre renda familiar\n\n📍 Em São Luís, há 20 unidades CRAS disponíveis.\n\nPosso mostrar no mapa o CRAS mais próximo de você?";
    }
    
    if (lowerMessage.includes("matrícula") || lowerMessage.includes("escola")) {
      return "Para matrícula escolar na rede pública:\n\n✅ Certidão de nascimento da criança\n✅ RG e CPF dos responsáveis\n✅ Comprovante de residência\n✅ Histórico escolar (se aplicável)\n\n📅 O período de matrículas geralmente é em dezembro/janeiro.\n\nQuer saber quais escolas estão disponíveis na sua região?";
    }
    
    return "Entendi sua dúvida! Posso ajudar com informações sobre:\n\n📄 Documentos (RG, CPF, CNH)\n💰 Benefícios sociais (Bolsa Família, BPC)\n🏫 Educação (matrículas, creches)\n🏥 Saúde (vacinas, consultas)\n📍 Localização de postos de atendimento\n\nSobre qual assunto você gostaria de saber mais?";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await sendMessage(userMessage.content);
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Erro ao enviar mensagem:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Desculpe, ocorreu um erro. Por favor, tente novamente.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const quickActions = [
    "Como tirar RG?",
    "Bolsa Família",
    "Matrícula escolar",
    "Postos de saúde",
  ];

  return (
    <section 
      id="chat" 
      className="py-16 md:py-24"
      aria-labelledby="chat-heading"
    >
      <div className="container mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-light rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-primary" aria-hidden="true" />
            <span className="text-sm font-medium text-primary">
              Assistente Virtual
            </span>
          </div>
          <h2 
            id="chat-heading"
            className="text-2xl md:text-3xl font-bold text-foreground mb-3"
          >
            Tire suas dúvidas agora
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Nosso assistente virtual está disponível 24 horas para ajudar você 
            com informações sobre serviços públicos.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Chat Container */}
          <div className="bg-card rounded-2xl shadow-elevated border border-border overflow-hidden">
            {/* Chat Header */}
            <div className="bg-primary px-6 py-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-primary-foreground" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-semibold text-primary-foreground">
                  Assistente Cidadão
                </h3>
                <p className="text-xs text-primary-foreground/80">
                  Online • Pronto para ajudar
                </p>
              </div>
            </div>

            {/* Messages Area */}
            <div 
              className="h-80 md:h-96 overflow-y-auto p-4 md:p-6 space-y-4"
              role="log"
              aria-live="polite"
              aria-label="Mensagens do chat"
            >
              {messages.map((message, index) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex gap-3",
                    message.role === "user" ? "justify-end" : "justify-start",
                    index === messages.length - 1 && message.role === "assistant" 
                      ? "animate-slide-in-left" 
                      : index === messages.length - 1 
                        ? "animate-slide-in-right" 
                        : ""
                  )}
                >
                  {message.role === "assistant" && (
                    <div 
                      className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0"
                      aria-hidden="true"
                    >
                      <Bot className="w-4 h-4 text-primary-foreground" />
                    </div>
                  )}
                  <div
                    className={cn(
                      "max-w-[80%] rounded-2xl px-4 py-3 text-sm",
                      message.role === "user"
                        ? "bg-primary-light text-foreground rounded-br-md"
                        : "bg-card border border-border text-foreground rounded-bl-md shadow-sm"
                    )}
                  >
                    <p className="whitespace-pre-line">{message.content}</p>
                  </div>
                  {message.role === "user" && (
                    <div 
                      className="w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0"
                      aria-hidden="true"
                    >
                      <User className="w-4 h-4 text-muted-foreground" />
                    </div>
                  )}
                </div>
              ))}
              
              {isLoading && (
                <div className="flex gap-3 animate-slide-in-left">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div className="bg-card border border-border rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span className="text-sm">Digitando...</span>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            {messages.length <= 2 && (
              <div className="px-4 md:px-6 pb-4 flex flex-wrap gap-2">
                {quickActions.map((action) => (
                  <button
                    key={action}
                    onClick={() => setInputValue(action)}
                    className="px-3 py-1.5 text-sm bg-primary-light text-primary rounded-full hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
                  >
                    {action}
                  </button>
                ))}
              </div>
            )}

            {/* Input Area */}
            <form 
              onSubmit={handleSubmit}
              className="p-4 md:p-6 border-t border-border bg-muted/30"
            >
              <div className="flex gap-3">
                <label htmlFor="chat-input" className="sr-only">
                  Digite sua mensagem
                </label>
                <input
                  ref={inputRef}
                  id="chat-input"
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Digite sua dúvida..."
                  disabled={isLoading}
                  className="flex-1 px-4 py-3 bg-card border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all disabled:opacity-50"
                />
                <Button 
                  type="submit" 
                  size="icon" 
                  className="w-12 h-12 rounded-xl"
                  disabled={!inputValue.trim() || isLoading}
                  aria-label="Enviar mensagem"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChatBot;
