import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    Pill,
    ClipboardCheck,
    AlertTriangle,
    BarChart3,
    BrainCircuit,
    Users,
    ArrowDownUp,
    Menu,
    X,
    LogOut,
    ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";

interface NavItem {
    label: string;
    path: string;
    icon: React.ElementType;
}

const navItems: NavItem[] = [
    { label: "Dashboard", path: "/manager/dashboard", icon: LayoutDashboard },
    { label: "Medicines", path: "/manager/medicines", icon: Pill },
    { label: "Stock Movements", path: "/manager/stock-movements", icon: ArrowDownUp },
    { label: "Pending Approvals", path: "/manager/pending", icon: ClipboardCheck },
    { label: "Alerts", path: "/manager/alerts", icon: AlertTriangle },
    { label: "Analytics", path: "/manager/analytics", icon: BarChart3 },
    { label: "AI Forecast", path: "/manager/forecast", icon: BrainCircuit },
    { label: "Staff", path: "/manager/staff", icon: Users },
];

interface DashboardLayoutProps {
    children: React.ReactNode;
}

export default function ManagerDashboardLayout({
    children,
}: DashboardLayoutProps) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth()

    return (
        <div className="min-h-screen bg-background flex">
            {/* Mobile overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={cn(
                    "fixed inset-y-0 left-0 z-50 w-64 bg-sidebar text-sidebar-foreground flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static",
                    sidebarOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                <div className="p-5 flex items-center gap-3 border-b border-sidebar-border">
                    <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center">
                        <Pill className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h2 className="font-display font-bold text-sm truncate text-sidebar-foreground">MedStock AI</h2>
                        <p className="text-xs text-sidebar-foreground/60 truncate">{user?.pharmacy?.name}</p>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="lg:hidden text-sidebar-foreground hover:bg-sidebar-accent"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <X className="w-5 h-5" />
                    </Button>
                </div>

                <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setSidebarOpen(false)}
                                className={cn(
                                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                                    isActive
                                        ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                                        : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                                )}
                            >
                                <item.icon className="w-4.5 h-4.5 shrink-0" />
                                <span>{item.label}</span>
                                {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-3 border-t border-sidebar-border">
                    <div className="flex items-center gap-3 px-3 py-2 mb-2">
                        <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-xs font-bold">
                            {user ? `${user.firstName[0]}${user.lastName[0]}` : "?"}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate text-sidebar-foreground">{user ? `${user.firstName} ${user.lastName}` : "Unknown"}</p>
                            {user?.role?.toLowerCase() ?? "Manager"}
                        </div>
                    </div>
                    <Button
                        variant="ghost"
                        className="w-full justify-start text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                        onClick={() => {
                            logout();
                            navigate("/login");
                        }}
                    >
                        <LogOut className="w-4 h-4 mr-2" />
                        Sign out
                    </Button>
                </div>
            </aside>

            {/* Main content */}
            <div className="flex-1 flex flex-col min-w-0">
                <header className="h-16 border-b bg-card flex items-center px-4 lg:px-6 gap-4">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="lg:hidden"
                        onClick={() => setSidebarOpen(true)}
                    >
                        <Menu className="w-5 h-5" />
                    </Button>
                    <div className="flex-1" />
                    {/* <span className="text-xs font-medium text-muted-foreground bg-accent px-3 py-1.5 rounded-full capitalize">
                        {role}
                    </span> */}
                </header>
                <main className="flex-1 p-4 lg:p-6 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
