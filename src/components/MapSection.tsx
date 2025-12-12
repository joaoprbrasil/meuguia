import { MapPin, Clock, Phone, Building2, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { LocationData } from "@/pages/Index"; // Importando a tipagem

// Ícones (Mantenha sua configuração de ícones aqui)
const iconBaseConfig: L.IconOptions = {
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
  iconUrl: '', 
};
const vivaIcon = new L.Icon({ ...iconBaseConfig, iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png' });
const crasIcon = new L.Icon({ ...iconBaseConfig, iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png' });

// Interface das Props
interface MapSectionProps {
  locations: LocationData[];
  onRegisterInteraction: (id: number, type: 'route' | 'call') => void;
}

const MapSection = ({ locations, onRegisterInteraction }: MapSectionProps) => {
  const openGoogleMaps = (lat: number, lng: number, id: number) => {
    // 1. Registra a interação no Dashboard
    onRegisterInteraction(id, 'route');
    // 2. Abre o mapa
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, '_blank');
  };

  const handleCall = (phone: string, id: number) => {
     onRegisterInteraction(id, 'call');
     window.location.href = `tel:${phone.replace(/\D/g,'')}`;
  };

  return (
    <section id="mapa" className="py-16 md:py-24" aria-labelledby="map-heading">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-light rounded-full mb-4">
            <MapPin className="w-4 h-4 text-primary" aria-hidden="true" />
            <span className="text-sm font-medium text-primary">Rede de Atendimento</span>
          </div>
          <h2 id="map-heading" className="text-2xl md:text-3xl font-bold text-foreground mb-3">
            Encontre o posto mais próximo
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Consulte endereços e veja a demanda em tempo real no painel abaixo.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 h-[600px]">
          {/* MAPA */}
          <div className="order-2 lg:order-1 h-full rounded-2xl overflow-hidden shadow-elevated border border-border relative z-0">
            <MapContainer center={[-2.52, -44.25]} zoom={12} scrollWheelZoom={true} className="h-full w-full">
              <TileLayer attribution='© OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              {locations.map((location) => (
                <Marker 
                  key={location.id} 
                  position={[location.lat, location.lng]}
                  icon={location.type === 'Viva Cidadão' ? vivaIcon : crasIcon}
                >
                  <Popup className="text-sm font-sans">
                    <div className="min-w-[160px] p-1">
                      <strong className="block text-foreground text-sm mb-1">{location.fullName}</strong>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full uppercase ${location.type === 'Viva Cidadão' ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"}`}>
                        {location.type === 'Viva Cidadão' ? "VIVA" : "CRAS"}
                      </span>
                      <p className="text-xs text-muted-foreground my-2">{location.address}</p>
                      <Button size="sm" className="w-full h-8 text-xs" onClick={() => openGoogleMaps(location.lat, location.lng, location.id)}>
                        <Navigation className="w-3 h-3 mr-1.5" /> Ir agora
                      </Button>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {/* LISTA */}
          <div className="order-1 lg:order-2 space-y-4 overflow-y-auto pr-2 custom-scrollbar max-h-full">
            <h3 className="font-semibold text-foreground text-lg mb-4 flex items-center gap-2 sticky top-0 bg-background py-2 z-10 border-b">
              <Building2 className="w-5 h-5 text-primary" /> {locations.length} Unidades
            </h3>
            <ul className="space-y-4 pb-4">
              {locations.map((location) => (
                <li key={location.id} className="bg-card rounded-xl p-4 border border-border hover:shadow-md transition-all group">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${location.type === 'Viva Cidadão' ? "bg-blue-100 text-blue-600" : "bg-green-100 text-green-600"}`}>
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground text-sm">{location.fullName}</h4>
                      <p className="text-xs text-muted-foreground mb-1">{location.address}</p>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground/80">
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {location.hours}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-dashed flex gap-2">
                    <Button variant="ghost" size="sm" className="flex-1 h-8 text-xs" onClick={() => openGoogleMaps(location.lat, location.lng, location.id)}>
                      <Navigation className="w-3 h-3 mr-1.5" /> Rota
                    </Button>
                    <Button variant="ghost" size="sm" className="flex-1 h-8 text-xs" onClick={() => handleCall(location.phone, location.id)}>
                      <Phone className="w-3 h-3 mr-1.5" /> Ligar
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;