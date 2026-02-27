import ManagerDashboardLayout from "@/components/layout/ManagerDashboardLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertTriangle, PackageX, Clock } from "lucide-react";

const expiryAlerts = [
    { name: "Paracetamol 500mg", batch: "PAR-2026-012", expiry: "Mar 5, 2026", daysLeft: 8 },
    { name: "Cetirizine 10mg", batch: "CET-2026-003", expiry: "Mar 12, 2026", daysLeft: 15 },
    { name: "Aspirin 100mg", batch: "ASP-2026-019", expiry: "Mar 25, 2026", daysLeft: 28 },
];

const lowStockAlerts = [
    { name: "Omeprazole 20mg", batch: "OMP-2026-005", current: 12, threshold: 50 },
    { name: "Salbutamol Inhaler", batch: "SAL-2026-007", current: 3, threshold: 10 },
];

export default function ManagerAlerts() {
    return (
        <ManagerDashboardLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="font-display text-2xl font-bold text-foreground">Alerts</h1>
                    <p className="text-muted-foreground text-sm mt-1">Expiry and low-stock notifications</p>
                </div>

                <Tabs defaultValue="expiry">
                    <TabsList>
                        <TabsTrigger value="expiry" className="gap-2">
                            <Clock className="w-4 h-4" />
                            Expiry ({expiryAlerts.length})
                        </TabsTrigger>
                        <TabsTrigger value="lowstock" className="gap-2">
                            <PackageX className="w-4 h-4" />
                            Low Stock ({lowStockAlerts.length})
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="expiry" className="mt-4 space-y-3">
                        {expiryAlerts.map((alert) => (
                            <div key={alert.batch} className="bg-card rounded-xl border shadow-card p-5 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center shrink-0">
                                        <AlertTriangle className="w-5 h-5 text-warning" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-foreground">{alert.name}</p>
                                        <p className="text-xs text-muted-foreground">Batch: {alert.batch} · Expires: {alert.expiry}</p>
                                    </div>
                                </div>
                                <span className={`text-sm font-bold ${alert.daysLeft <= 10 ? "text-destructive" : "text-warning"}`}>
                                    {alert.daysLeft}d left
                                </span>
                            </div>
                        ))}
                    </TabsContent>

                    <TabsContent value="lowstock" className="mt-4 space-y-3">
                        {lowStockAlerts.map((alert) => (
                            <div key={alert.batch} className="bg-card rounded-xl border shadow-card p-5 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center shrink-0">
                                        <PackageX className="w-5 h-5 text-destructive" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-foreground">{alert.name}</p>
                                        <p className="text-xs text-muted-foreground">Batch: {alert.batch} · Threshold: {alert.threshold}</p>
                                    </div>
                                </div>
                                <span className="text-sm font-bold text-destructive">{alert.current} left</span>
                            </div>
                        ))}
                    </TabsContent>
                </Tabs>
            </div>
        </ManagerDashboardLayout>
    );
}