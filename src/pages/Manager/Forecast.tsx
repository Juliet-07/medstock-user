import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import ManagerDashboardLayout from "@/components/layout/ManagerDashboardLayout";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { BrainCircuit, Sparkles } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const medicines = ["Paracetamol 500mg", "Amoxicillin 500mg", "Ibuprofen 200mg", "Metformin 850mg"];

const mockForecast = [
  { day: "Day 1", predicted: 42, actual: 38 },
  { day: "Day 2", predicted: 45, actual: 44 },
  { day: "Day 3", predicted: 38, actual: null },
  { day: "Day 4", predicted: 50, actual: null },
  { day: "Day 5", predicted: 47, actual: null },
  { day: "Day 6", predicted: 52, actual: null },
  { day: "Day 7", predicted: 55, actual: null },
];

export default function Forecast() {
  const [searchParams] = useSearchParams();
  const role = (searchParams.get("role") as "staff" | "manager") || "manager";
  const [medicine, setMedicine] = useState("");
  const [range, setRange] = useState("7");
  const [showForecast, setShowForecast] = useState(false);

  const handleGenerate = () => {
    if (medicine) setShowForecast(true);
  };

  return (
    <ManagerDashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">AI Demand Forecast</h1>
          <p className="text-muted-foreground text-sm mt-1">Predict short-term demand with AI</p>
        </div>

        <div className="bg-card rounded-xl border shadow-card p-6">
          <div className="flex flex-wrap items-end gap-4">
            <div className="space-y-2 min-w-48">
              <Label>Medicine</Label>
              <Select value={medicine} onValueChange={setMedicine}>
                <SelectTrigger>
                  <SelectValue placeholder="Select medicine" />
                </SelectTrigger>
                <SelectContent>
                  {medicines.map((m) => (
                    <SelectItem key={m} value={m}>{m}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 min-w-32">
              <Label>Forecast Range</Label>
              <Select value={range} onValueChange={setRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">7 days</SelectItem>
                  <SelectItem value="14">14 days</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={handleGenerate} disabled={!medicine}>
              <Sparkles className="w-4 h-4 mr-2" />
              Generate Forecast
            </Button>
          </div>
        </div>

        {showForecast ? (
          <div className="bg-card rounded-xl border shadow-card p-6 animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <BrainCircuit className="w-5 h-5 text-primary" />
              <h3 className="font-display font-semibold text-foreground">
                {medicine} — {range}-Day Forecast
              </h3>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockForecast}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(160, 15%, 90%)" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="predicted" stroke="hsl(204, 51%, 34%)" strokeWidth={2} dot={{ fill: "hsl(204, 51%, 34%)" }} />
                  <Line type="monotone" dataKey="actual" stroke="hsl(38, 92%, 50%)" strokeWidth={2} dot={{ fill: "hsl(38, 92%, 50%)" }} connectNulls={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              Blue = predicted demand · Orange = actual (historical). AI predictions are based on historical usage patterns.
            </p>
          </div>
        ) : (
          <div className="bg-muted/30 rounded-xl border border-dashed p-16 text-center">
            <BrainCircuit className="w-12 h-12 mx-auto mb-4 text-muted-foreground/40" />
            <p className="text-muted-foreground">Select a medicine and generate a forecast to see predictions here.</p>
          </div>
        )}
      </div>
    </ManagerDashboardLayout>
  );
}
