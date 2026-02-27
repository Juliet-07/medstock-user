import { useSearchParams } from "react-router-dom";
import ManagerDashboardLayout from "@/components/layout/ManagerDashboardLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrendingUp, TrendingDown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const fastMoving = [
  { name: "Paracetamol 500mg", usage: 1240 },
  { name: "Amoxicillin 500mg", usage: 980 },
  { name: "Ibuprofen 200mg", usage: 870 },
  { name: "Metformin 850mg", usage: 650 },
  { name: "Omeprazole 20mg", usage: 520 },
];

const slowMoving = [
  { name: "Doxycycline 100mg", usage: 12 },
  { name: "Ranitidine 150mg", usage: 18 },
  { name: "Chloroquine 250mg", usage: 25 },
  { name: "Erythromycin 250mg", usage: 32 },
  { name: "Nifedipine 20mg", usage: 40 },
];

export default function Analytics() {
  const [searchParams] = useSearchParams();
  const role = (searchParams.get("role") as "staff" | "manager") || "manager";

  return (
    <ManagerDashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground text-sm mt-1">Medicine usage insights for your pharmacy</p>
        </div>

        <Tabs defaultValue="fast">
          <TabsList>
            <TabsTrigger value="fast" className="gap-2">
              <TrendingUp className="w-4 h-4" />
              Fast Moving
            </TabsTrigger>
            <TabsTrigger value="slow" className="gap-2">
              <TrendingDown className="w-4 h-4" />
              Slow Moving
            </TabsTrigger>
          </TabsList>

          <TabsContent value="fast" className="mt-4">
            <div className="bg-card rounded-xl border shadow-card p-5">
              <h3 className="font-display font-semibold text-foreground mb-4">Top 5 Fast-Moving Medicines (30 days)</h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={fastMoving} layout="vertical" margin={{ left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(160, 15%, 90%)" />
                    <XAxis type="number" tick={{ fontSize: 12 }} />
                    <YAxis dataKey="name" type="category" width={140} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="usage" fill="hsl(204, 51%, 34%)" radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="slow" className="mt-4">
            <div className="bg-card rounded-xl border shadow-card p-5">
              <h3 className="font-display font-semibold text-foreground mb-4">Top 5 Slow-Moving Medicines (30 days)</h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={slowMoving} layout="vertical" margin={{ left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(160, 15%, 90%)" />
                    <XAxis type="number" tick={{ fontSize: 12 }} />
                    <YAxis dataKey="name" type="category" width={140} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="usage" fill="hsl(38, 92%, 50%)" radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </ManagerDashboardLayout>
  );
}
