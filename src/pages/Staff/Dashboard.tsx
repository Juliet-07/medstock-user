import { Link } from "react-router-dom";
import StaffDashboardLayout from "@/components/layout/StaffDashboardLayout";
import StatCard from "@/components/dashboard/StatCard";
import { ClipboardCheck, AlertTriangle, PackageX, Activity, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const mySubmissions = [
  { name: "Amoxicillin 500mg", batch: "AMX-2026-001", date: "Feb 24, 2026" },
  { name: "Ibuprofen 200mg", batch: "IBU-2026-015", date: "Feb 25, 2026" },
  { name: "Metformin 850mg", batch: "MET-2026-008", date: "Feb 25, 2026" },
];

const expiryAlerts = [
  { name: "Paracetamol 500mg", expiry: "Mar 5, 2026", daysLeft: 8 },
  { name: "Cetirizine 10mg", expiry: "Mar 12, 2026", daysLeft: 15 },
];

const lowStockAlerts = [
  { name: "Omeprazole 20mg", current: 12, threshold: 50 },
  { name: "Salbutamol Inhaler", current: 3, threshold: 10 },
];

const recentActivity = [
  { action: "Stock In", medicine: "Paracetamol 500mg", qty: "+200", by: "Sarah J.", time: "2h ago" },
  { action: "Stock Out", medicine: "Amoxicillin 500mg", qty: "-30", by: "Mark T.", time: "4h ago" },
  { action: "Submitted", medicine: "Ibuprofen 200mg", qty: "500", by: "Sarah J.", time: "5h ago" },
  { action: "Approved", medicine: "Metformin 850mg", qty: "150", by: "Manager", time: "6h ago" },
];

export default function StaffDashboard() {
  return (
    <StaffDashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Staff Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Your daily overview — alerts and submissions.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Expiry Alerts" value={2} icon={AlertTriangle} variant="warning" trend="Within 30 days" />
          <StatCard title="Low Stock" value={2} icon={PackageX} variant="destructive" trend="Below threshold" />
          <StatCard title="My Submissions" value={5} icon={ClipboardCheck} trend="3 approved, 2 pending" />
          <StatCard title="Today's Movements" value={8} icon={Activity} variant="success" trend="5 in, 3 out" />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* My Submissions */}
          <div className="bg-card rounded-xl border shadow-card p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold text-foreground">My Submissions</h3>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/staff/inventory">
                  Add new <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>
              </Button>
            </div>
            <div className="space-y-3">
              {mySubmissions.map((med) => (
                <div key={med.batch} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-foreground">{med.name}</p>
                    <p className="text-xs text-muted-foreground">Batch: {med.batch}</p>
                  </div>
                  <Badge variant="outline" className="text-xs text-warning border-warning/30">Pending</Badge>
                </div>
              ))}
            </div>
          </div>

          {/* Alerts */}
          <div className="space-y-6">
            <div className="bg-card rounded-xl border shadow-card p-5">
              <h3 className="font-display font-semibold text-foreground mb-4">Expiry Alerts</h3>
              <div className="space-y-3">
                {expiryAlerts.map((alert) => (
                  <div key={alert.name} className="flex items-center justify-between p-3 bg-warning/5 border border-warning/10 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-foreground">{alert.name}</p>
                      <p className="text-xs text-muted-foreground">Expires: {alert.expiry}</p>
                    </div>
                    <span className="text-xs font-semibold text-warning">{alert.daysLeft}d left</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card rounded-xl border shadow-card p-5">
              <h3 className="font-display font-semibold text-foreground mb-4">Low Stock Alerts</h3>
              <div className="space-y-3">
                {lowStockAlerts.map((alert) => (
                  <div key={alert.name} className="flex items-center justify-between p-3 bg-destructive/5 border border-destructive/10 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-foreground">{alert.name}</p>
                      <p className="text-xs text-muted-foreground">Threshold: {alert.threshold}</p>
                    </div>
                    <span className="text-xs font-semibold text-destructive">{alert.current} left</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-card rounded-xl border shadow-card p-5">
          <h3 className="font-display font-semibold text-foreground mb-4">Recent Activity</h3>
          <div className="space-y-2">
            {recentActivity.map((item, i) => (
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
                  <p className={`text-sm font-mono font-medium ${item.qty.startsWith("+") ? "text-success" : item.qty.startsWith("-") ? "text-destructive" : "text-foreground"}`}>
                    {item.qty}
                  </p>
                  <p className="text-xs text-muted-foreground">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </StaffDashboardLayout>
  );
}