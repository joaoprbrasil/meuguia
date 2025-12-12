import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { TrendingUp, Users, AlertTriangle, Clock, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button"; // Importe o Button
import { LocationData } from "@/pages/Index";

interface DashboardProps {
  data: LocationData[];
  onReset: () => void; // Nova prop
}

const DashboardSection = ({ data, onReset }: DashboardProps) => {
  const chartData = [...data].sort((a, b) => b.acessos - a.acessos);
  const totalInteracoes = data.reduce((acc, curr) => acc + curr.acessos, 0);
  
  // Se ninguém clicou ainda, pega o primeiro da lista padrão, mas com 0 acessos
  const unidadeMaisBuscada = chartData[0];
  const temDados = totalInteracoes > 0;
  
  const isCritical = unidadeMaisBuscada.acessos > 10; // Baixei o limite para testes

  return (
    <section className="py-12 bg-muted/30 border-t border-border animate-fade-in-up">
      <div className="container mx-auto">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-primary" />
              Monitoramento de Demanda (Real-Time)
            </h2>
            <p className="text-muted-foreground mt-1">
              Contabilizando apenas interações reais dos usuários.
            </p>
          </div>
          <div className="flex items-center gap-3">
             {/* Botão de Reset para testes */}
            <Button variant="outline" size="sm" onClick={onReset} className="h-8 text-xs">
               <RotateCcw className="w-3 h-3 mr-2" />
               Resetar Dados
            </Button>
            <div className="flex items-center gap-2 text-xs font-medium bg-green-100 text-green-800 px-3 py-1 rounded-full border border-green-200">
              <Clock className="w-3 h-3 animate-pulse" />
              Ao vivo
            </div>
          </div>
        </div>

        {/* MENSAGEM SE ESTIVER VAZIO */}
        {!temDados ? (
          <div className="text-center py-12 border-2 border-dashed border-border rounded-xl bg-card">
            <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-semibold text-foreground">Aguardando interações</h3>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">
              O painel está zerado. Vá até o mapa acima e clique em <b>"Traçar Rota"</b> ou <b>"Ligar"</b> em alguma unidade para popular os dados.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Interações Totais</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{totalInteracoes}</div>
                  <p className="text-xs text-muted-foreground">Cliques registrados na sessão</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Unidade Mais Procurada</CardTitle>
                  <TrendingUp className="h-4 w-4 text-blue-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold truncate">{unidadeMaisBuscada.fullName}</div>
                  <p className="text-xs text-muted-foreground">
                    {unidadeMaisBuscada.acessos} interações
                  </p>
                </CardContent>
              </Card>

              <Card className={`${isCritical ? "bg-red-50 border-red-200" : "bg-green-50 border-green-200"}`}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className={`text-sm font-medium ${isCritical ? "text-red-800" : "text-green-800"}`}>
                    Status da Rede
                  </CardTitle>
                  <AlertTriangle className={`h-4 w-4 ${isCritical ? "text-red-600" : "text-green-600"}`} />
                </CardHeader>
                <CardContent>
                  <div className={`text-2xl font-bold ${isCritical ? "text-red-900" : "text-green-900"}`}>
                    {isCritical ? "Alta Demanda" : "Normal"}
                  </div>
                  <p className={`text-xs ${isCritical ? "text-red-700" : "text-green-700"}`}>
                    {isCritical 
                      ? `Fila provável no ${unidadeMaisBuscada.name}` 
                      : "Fluxo de atendimento estável"}
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Ranking de Procura por Unidade</CardTitle>
                <CardDescription>Visualização em tempo real dos cliques por unidade.</CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <div className="h-[350px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 10, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e7eb" />
                      <XAxis type="number" allowDecimals={false} />
                      <YAxis dataKey="name" type="category" width={140} tick={{fontSize: 12}} tickLine={false} axisLine={false} />
                      <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px' }} />
                      <Bar dataKey="acessos" radius={[0, 4, 4, 0]} barSize={24}>
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </section>
  );
};

export default DashboardSection;