"use client";

import { Role } from "@prisma/client";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import Router from "@/lib/router";
import { OrganizationLogo } from "@/components/organization-logo";

type SupervisorSidebarProps = {
  enterpriseName: string;
  enterpriseImageUrl?: string | null;
  userName: string;
  userRoles: Role[];
  isUserAdmin: boolean;
};

const roleLabels: Record<Role, string> = {
  ADMIN: "Administrador",
  OPERATOR: "Operador",
  SUPERVISOR: "Supervisor",
};

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function SupervisorSidebar({
  enterpriseName,
  enterpriseImageUrl,
  userName,
  userRoles,
  isUserAdmin,
}: SupervisorSidebarProps) {
  const { lang } = useParams<{ lang: string }>();
  const pathname = usePathname();
  const dashboardPath = Router.getDashboardPathname(lang);
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: "📊", href: dashboardPath },
    { id: "sectors", label: "Setores", icon: "🏢", href: Router.getDashboardSectorsPathname(lang) },
    {
      id: "lines",
      label: "Linhas de Produção",
      icon: "⚙️",
      href: Router.getDashboardProductionLinesPathname(lang),
    },
    //{ id: "orders", label: "Ordens de Serviço", icon: "📋" },
    {
      id: "operators",
      label: "Operadores",
      icon: "👷",
      href: Router.getDashboardOperatorsPathname(lang),
    },
    {
      id: "clients",
      label: "Clientes",
      icon: "🤝",
      href: Router.getDashboardClientsPathname(lang),
    },
    {
      id: "production-orders",
      label: "Ordens de Produção",
      icon: "📋",
      href: Router.getDashboardProductionOrdersPathname(lang),
    },
    //{ id: "reports", label: "Relatórios", icon: "📈" },
    //{ id: "settings", label: "Configurações", icon: "⚙️" },
  ];

  if (isUserAdmin) {
    menuItems.push({
      id: "team",
      label: "Equipe",
      icon: "👥",
      href: Router.getUsersPathname(lang),
    });
  }

  return (
    <aside className="flex w-64 shrink-0 flex-col bg-sidebar text-sidebar-foreground shadow-xl">
      <div className="flex items-center gap-3 border-b border-sidebar-border p-6">
        <OrganizationLogo
          name={enterpriseName}
          imageUrl={enterpriseImageUrl}
          popoverSide="right"
          className="w-full justify-start bg-transparent px-0 text-sidebar-foreground hover:bg-sidebar-hover sm:px-0"
        />
      </div>

      <nav className="flex-grow space-y-1.5 overflow-y-auto p-4">
        {menuItems.map((item) => {
          const isActive = item.id === "dashboard"
            ? pathname === dashboardPath
            : item.id === "team"
              ? pathname.startsWith(`/${lang}/system/team/`)
              : pathname === item.href;

          return (
            <Link
              key={item.id}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                isActive
                  ? "bg-sidebar-active font-semibold text-sidebar-active-foreground shadow-md"
                  : "text-sidebar-muted hover:bg-sidebar-hover hover:text-sidebar-foreground"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-3 border-t border-sidebar-border bg-sidebar/50 p-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-sidebar-border bg-sidebar-hover font-bold text-sidebar-foreground">
          {getInitials(userName)}
        </div>
        <div className="overflow-hidden">
          <p className="truncate text-sm font-semibold text-sidebar-foreground">{userName}</p>
          <span className="block truncate text-xs text-sidebar-muted">
            {userRoles.length ? userRoles.map((role) => roleLabels[role]).join(", ") : "Usuário"}
          </span>
        </div>
      </div>
    </aside>
  );
}
