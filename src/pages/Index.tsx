import { useState, useEffect } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ChatBot from "@/components/ChatBot";
import ServicesSection from "@/components/ServicesSection";
import MapSection from "@/components/MapSection";
import DashboardSection from "@/components/DashboardSection";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import AccessibilityToolbar from "@/components/AccessibilityToolbar";


// ZERAMOS TODOS OS ACESSOS INICIAIS AQUI
const INITIAL_DATA = [
  {
    id: 1,
    name: "Viva - Shop. da Ilha",
    fullName: "Viva - Shopping da Ilha",
    type: "Viva Cidadão",
    address: "Av. Daniel de La Touche, 987 - Cohama",
    hours: "Seg-Sex: 10h às 22h",
    phone: "(98) 3246-9209",
    lat: -2.5270068,
    lng: -44.2546698,
    acessos: 0, // Começa com 0
    color: "#2563eb" 
  },
  {
    id: 2,
    name: "Viva - São Luís Shop.",
    fullName: "Viva - São Luís Shopping",
    type: "Viva Cidadão",
    address: "Av. Prof. Carlos Cunha - Jaracaty",
    hours: "Seg-Sex: 10h às 22h",
    phone: "(98) 3261-5100",
    lat: -2.5099578,
    lng: -44.2866499,
    acessos: 0, // Começa com 0
    color: "#60a5fa"
  },
  {
    id: 3,
    name: "Viva - Golden Shop.",
    fullName: "Viva - Golden Shopping",
    type: "Viva Cidadão",
    address: "Av. dos Holandeses, 200 - Calhau",
    hours: "Seg-Sex: 10h às 22h",
    phone: "(98) 3261-5100",
    lat: -2.4898965,
    lng: -44.2639998,
    acessos: 0, // Começa com 0
    color: "#93c5fd"
  },
  {
    id: 4,
    name: "Viva - Beira Mar",
    fullName: "Viva - Beira Mar",
    type: "Viva Cidadão",
    address: "Av. Beira-Mar, S/N - Centro",
    hours: "Seg-Sex: 08h às 18h",
    phone: "(98) 3221-0569",
    lat: -2.524568,
    lng: -44.299555,
    acessos: 0, // Começa com 0
    color: "#3b82f6"
  },
  {
    id: 5,
    name: "CRAS Turu",
    fullName: "CRAS Turu",
    type: "Assistência Social",
    address: "Av. Bahia, 753 - Chácara Brasil",
    hours: "Seg-Sex: 08h às 17h",
    phone: "(98) 99129-0665",
    lat: -2.5052121,
    lng: -44.2179474,
    acessos: 0, // Começa com 0
    color: "#22c55e"
  },
  {
    id: 6,
    name: "CRAS Bequimão",
    fullName: "CRAS Bequimão",
    type: "Assistência Social",
    address: "Tv. Bequimão - Bequimão",
    hours: "Seg-Sex: 08h às 17h",
    phone: "(98) 99140-7939",
    lat: -2.5282715,
    lng: -44.2485555,
    acessos: 0, // Começa com 0
    color: "#4ade80"
  },
  {
    id: 7,
    name: "CRAS Cid. Operária",
    fullName: "CRAS Cidade Operária",
    type: "Assistência Social",
    address: "R. Vinte e Sete, 431 - Cidade Operária",
    hours: "Seg-Sex: 08h às 17h",
    phone: "(98) 3243-5174",
    lat: -2.5835736,
    lng: -44.2060353,
    acessos: 0, // Começa com 0
    color: "#16a34a"
  },
  {
    id: 8,
    name: "CRAS Centro",
    fullName: "CRAS Centro",
    type: "Assistência Social",
    address: "Rua do Sol, 123 - Centro",
    hours: "Seg-Sex: 08h às 17h",
    phone: "(98) 3232-5678",
    lat: -2.531235,
    lng: -44.301389,
    acessos: 0, // Começa com 0
    color: "#15803d"
  }
];

export interface LocationData {
  id: number;
  name: string;
  fullName: string;
  type: string;
  address: string;
  hours: string;
  phone: string;
  lat: number;
  lng: number;
  acessos: number;
  color: string;
}

const Index = () => {
  const [locations, setLocations] = useState<LocationData[]>(INITIAL_DATA);

  useEffect(() => {
    const savedData = localStorage.getItem("mgcidadao_stats_v2"); // Mudei a chave para forçar um reset se você não limpar
    if (savedData) {
      setLocations(JSON.parse(savedData));
    }
  }, []);

  const handleRegisterInteraction = (id: number, actionType: 'route' | 'call') => {
    setLocations(prevLocations => {
      const newLocations = prevLocations.map(loc => {
        if (loc.id === id) {
          // AQUI ESTÁ A MÁGICA: Só soma +1 se for clicado
          return { ...loc, acessos: loc.acessos + 1 };
        }
        return loc;
      });
      localStorage.setItem("mgcidadao_stats_v2", JSON.stringify(newLocations));
      return newLocations;
    });

    toast.success(actionType === 'route' ? "Rota calculada!" : "Iniciando chamada...", {
      description: "Estatística de demanda atualizada.",
      duration: 2000,
    });
  };

  // Função nova para zerar tudo
  const handleResetStats = () => {
    setLocations(INITIAL_DATA);
    localStorage.removeItem("mgcidadao_stats_v2");
    toast.info("Dados resetados", { description: "O dashboard agora está zerado." });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ChatBot />
        <ServicesSection />
        <MapSection 
          locations={locations} 
          onRegisterInteraction={handleRegisterInteraction} 
        />
        {/* Passamos a função de reset para o Dashboard */}
        <DashboardSection 
          data={locations} 
          onReset={handleResetStats} 
        />
      </main>
      <Footer />
      <Toaster />
      <AccessibilityToolbar />
    </div>
  );
};

export default Index;