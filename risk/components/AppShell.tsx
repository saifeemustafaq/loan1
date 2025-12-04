"use client";

import { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  FileText, 
  ShoppingBag, 
  Settings,
  LogOut,
  TrendingUp
} from "lucide-react";
import { useApp } from "@/lib/context/AppContext";

interface AppShellProps {
  children: ReactNode;
}

const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Loan Offers",
    href: "/dashboard/offers",
    icon: ShoppingBag,
  },
  {
    name: "Documents",
    href: "/dashboard/documents",
    icon: FileText,
  },
  {
    name: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

export default function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { state, reset } = useApp();

  const handleLogout = () => {
    reset();
    router.push("/");
  };

  if (!state.user) {
    return null;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="flex w-64 flex-col border-r border-gray-200 bg-white">
        {/* Logo */}
        <div className="flex h-16 items-center gap-3 border-b border-gray-200 px-6">
          <img
            src="https://logo.clearbit.com/intuit.com"
            alt="Intuit"
            className="h-8 w-8 object-contain"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-gray-900">Intuit</span>
            <span className="text-xs font-medium text-gray-500">Lending</span>
          </div>
        </div>

        {/* User Info */}
        <div className="border-b border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-muted">
              <span className="text-sm font-semibold text-primary">
                {state.user.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <div className="flex-1 overflow-hidden">
              <div className="truncate text-sm font-semibold text-gray-900">
                {state.user.name}
              </div>
              <div className="truncate text-xs text-gray-500">
                {state.user.email}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 p-4">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <button
                key={item.name}
                onClick={() => router.push(item.href)}
                className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary-muted text-primary"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <Icon className="h-5 w-5" strokeWidth={2} />
                {item.name}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100"
          >
            <LogOut className="h-5 w-5" strokeWidth={2} />
            Sign Out
          </button>
          <div className="mt-3 text-center text-xs text-gray-500">
            Demo Mode
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
          <div>
            <h1 className="text-xl font-semibold text-gray-900">
              {navigation.find(item => item.href === pathname)?.name || "Dashboard"}
            </h1>
          </div>
          
          {/* Readiness Score Badge (if available) */}
          {state.underwritingPacket && (
            <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2">
              <TrendingUp className="h-4 w-4 text-primary" strokeWidth={2} />
              <div>
                <div className="text-xs text-gray-500">Readiness Score</div>
                <div className="text-lg font-bold text-primary">
                  {state.underwritingPacket.riskMetrics.readinessScore}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50">
          {children}
        </main>
      </div>
    </div>
  );
}

