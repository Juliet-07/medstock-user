import { Link } from "react-router-dom";
import ManagerDashboardLayout from "@/components/layout/ManagerDashboardLayout";
import StatCard from "@/components/dashboard/StatCard";
import { ClipboardCheck, AlertTriangle, PackageX, TrendingUp, Pill, ArrowRight, Activity, BrainCircuit, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import axiosInstance from "@/lib/axiosInstance";
import { useQuery } from "@tanstack/react-query";

export default function ManagerDashboard() {
    const getDashboardData = async () => {
        const response = await axiosInstance.get("/manager/dashboard-data");
        return response.data;
    };

    const {
        data: dashboardData,
        isLoading,
        isError,
        refetch,
    } = useQuery({
        queryKey: ["dashboard-data"],
        queryFn: getDashboardData,
        staleTime: 5 * 60 * 1000,
    });

    // Safely destructure with fallbacks
    const overview = dashboardData?.overview ?? {};
    const alerts = dashboardData?.alerts ?? {};
    const recentActivity = dashboardData?.recentActivity ?? [];
    const topMedicines = dashboardData?.topMedicines ?? [];

    if (isLoading) {
        return (
            <ManagerDashboardLayout>
                <div className="flex items-center justify-center h-64">
                    <p className="text-muted-foreground text-sm">Loading dashboard...</p>
                </div>
            </ManagerDashboardLayout>
        );
    }

    if (isError) {
        return (
            <ManagerDashboardLayout>
                <div className="flex flex-col items-center justify-center h-64 gap-3">
                    <p className="text-destructive text-sm">Failed to load dashboard data.</p>
                    <Button variant="outline" size="sm" onClick={() => refetch()}>Retry</Button>
                </div>
            </ManagerDashboardLayout>
        );
    }

    return (
        <ManagerDashboardLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="font-display text-2xl font-bold text-foreground">Manager Dashboard</h1>
                    <p className="text-muted-foreground text-sm mt-1">
                        Approvals, alerts, and pharmacy insights at a glance.
                    </p>
                </div>

                {/* Stats — now from API */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatCard
                        title="Pending Approvals"
                        value={overview.pendingApprovals ?? 0}
                        icon={ClipboardCheck}
                        trend="Awaiting review"
                    />
                    <StatCard
                        title="Expiry Alerts"
                        value={overview.expiringItems ?? 0}
                        icon={AlertTriangle}
                        variant="warning"
                        trend="Within 30 days"
                    />
                    <StatCard
                        title="Low Stock"
                        value={overview.lowStockItems ?? 0}
                        icon={PackageX}
                        variant="destructive"
                        trend="Below threshold"
                    />
                    <StatCard
                        title="Total Medicines"
                        value={overview.totalMedicines ?? 0}
                        icon={Pill}
                        variant="success"
                        trend={`Staff: ${overview.totalStaff ?? 0}`}
                    />
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                    {/* Top Medicines (replaces hardcoded pending) */}
                    <div className="bg-card rounded-xl border shadow-card p-5">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-display font-semibold text-foreground">Top Medicines</h3>
                            <Button variant="ghost" size="sm" asChild>
                                <Link to="/manager/pending">
                                    Review all <ArrowRight className="w-3.5 h-3.5 ml-1" />
                                </Link>
                            </Button>
                        </div>
                        <div className="space-y-3">
                            {topMedicines.length > 0 ? topMedicines.map((med, i) => (
                                <div key={i} className="flex items-center justify-between p-3 bg-primary/5 border border-primary/10 rounded-lg">
                                    <div>
                                        <p className="text-sm font-medium text-foreground">{med.name}</p>
                                        <p className="text-xs text-muted-foreground">Batch: {med.batch}</p>
                                    </div>
                                    <Badge variant="secondary" className="text-xs">{med.date}</Badge>
                                </div>
                            )) : (
                                <p className="text-sm text-muted-foreground text-center py-4">No medicines to display</p>
                            )}
                        </div>
                    </div>

                    {/* Alerts — from API */}
                    <div className="space-y-6">
                        <div className="bg-card rounded-xl border shadow-card p-5">
                            <h3 className="font-display font-semibold text-foreground mb-4">Alert Summary</h3>
                            <div className="space-y-3">
                                {[
                                    { label: "Critical", value: alerts.critical ?? 0, color: "text-destructive", bg: "bg-destructive/5 border-destructive/10" },
                                    { label: "High", value: alerts.high ?? 0, color: "text-warning", bg: "bg-warning/5 border-warning/10" },
                                    { label: "Medium", value: alerts.medium ?? 0, color: "text-yellow-500", bg: "bg-yellow-500/5 border-yellow-500/10" },
                                    { label: "Low", value: alerts.low ?? 0, color: "text-muted-foreground", bg: "bg-muted/30 border-muted" },
                                ].map((alert) => (
                                    <div key={alert.label} className={`flex items-center justify-between p-3 border rounded-lg ${alert.bg}`}>
                                        <p className="text-sm font-medium text-foreground">{alert.label} Priority</p>
                                        <span className={`text-xs font-semibold ${alert.color}`}>{alert.value} alert{alert.value !== 1 ? "s" : ""}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-card rounded-xl border shadow-card p-5">
                            <h3 className="font-display font-semibold text-foreground mb-4">Stock Overview</h3>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                                    <p className="text-sm text-foreground">Approved Medicines</p>
                                    <span className="text-xs font-semibold text-success">{overview.approvedMedicines ?? 0}</span>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                                    <p className="text-sm text-foreground">Total Stock Value</p>
                                    <span className="text-xs font-semibold text-foreground">${overview.totalStockValue ?? 0}</span>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                                    <p className="text-sm text-foreground">Active Alerts</p>
                                    <span className="text-xs font-semibold text-warning">{overview.activeAlerts ?? 0}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Activity — from API */}
                <div className="bg-card rounded-xl border shadow-card p-5">
                    <h3 className="font-display font-semibold text-foreground mb-4">Recent Activity</h3>
                    <div className="space-y-2">
                        {recentActivity.length > 0 ? recentActivity.map((item, i) => (
                            <div key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/30 transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                                        <Activity className="w-4 h-4 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-foreground">
                                            <span className="font-medium">{item.action}</span> — {item.medicine}
                                        </p>
                                        <p className="text-xs text-muted-foreground">{item.by}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className={`text-sm font-mono font-medium ${String(item.qty).startsWith("+") ? "text-success" : String(item.qty).startsWith("-") ? "text-destructive" : "text-foreground"}`}>
                                        {item.qty}
                                    </p>
                                    <p className="text-xs text-muted-foreground">{item.time}</p>
                                </div>
                            </div>
                        )) : (
                            <p className="text-sm text-muted-foreground text-center py-4">No recent activity</p>
                        )}
                    </div>
                </div>

                {/* Manager Shortcuts */}
                <div className="grid sm:grid-cols-3 gap-4">
                    <Link to="/manager/analytics" className="bg-card rounded-xl border shadow-card p-5 hover:shadow-elevated transition-shadow group">
                        <TrendingUp className="w-5 h-5 text-primary mb-3" />
                        <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors">Analytics</h3>
                        <p className="text-xs text-muted-foreground mt-1">View fast & slow moving medicines</p>
                    </Link>
                    <Link to="/manager/forecast" className="bg-card rounded-xl border shadow-card p-5 hover:shadow-elevated transition-shadow group">
                        <BrainCircuit className="w-5 h-5 text-primary mb-3" />
                        <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors">AI Forecast</h3>
                        <p className="text-xs text-muted-foreground mt-1">Predict demand for 7–14 days</p>
                    </Link>
                    <Link to="/manager/staff" className="bg-card rounded-xl border shadow-card p-5 hover:shadow-elevated transition-shadow group">
                        <Users className="w-5 h-5 text-primary mb-3" />
                        <h3 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors">Staff Management</h3>
                        <p className="text-xs text-muted-foreground mt-1">Create and manage staff accounts</p>
                    </Link>
                </div>
            </div>
        </ManagerDashboardLayout>
    );
}