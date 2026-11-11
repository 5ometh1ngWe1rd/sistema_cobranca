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
    { id: "dashboard", label: "Visão geral", icon: "📊", href: dashboardPath },
    {
      id: "demands",
      label: "Demandas",
      icon: "📥",
      href: Router.getDashboardDemandsPathname(lang),
    },
    {
      id: "tasks",
      label: "Tarefas",
      icon: "✅",
      href: Router.getDashboardTasksPathname(lang),
    },
    {
      id: "calendar",
      label: "Agenda",
      icon: "🗓️",
      href: Router.getDashboardCalendarPathname(lang),
    },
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
    <aside className="flex h-full w-[4.5rem] shrink-0 flex-col items-center gap-4 py-4 text-sidebar-foreground">
      <div className="flex shrink-0 items-center justify-center">
        <OrganizationLogo
          name={enterpriseName}
          imageUrl={enterpriseImageUrl}
          popoverSide="right"
          className="!h-11 !w-11 !min-w-0 !justify-center !rounded-full !bg-background !p-0 !text-sidebar-foreground hover:!bg-sidebar-hover [&>span:last-child]:hidden"
        />
      </div>

      <nav
        aria-label="Navegação principal"
        className="navigation-widget-list flex min-h-0 flex-1 flex-col items-center gap-3 overflow-y-auto overscroll-contain px-2 py-1"
      >
        {menuItems.map((item) => {
          const isActive = item.id === "dashboard"
            ? pathname === dashboardPath
            : ["demands", "tasks", "calendar"].includes(item.id)
              ? pathname === item.href
            : item.id === "team"
              ? pathname.startsWith(`/${lang}/system/team/`)
              : pathname === item.href;

          return (
            <Link
              key={item.id}
              href={item.href}
              title={item.label}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xl transition duration-200 ease-out hover:scale-110 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                isActive
                  ? "bg-sidebar-active text-sidebar-active-foreground shadow-sm"
                  : "text-sidebar-muted hover:bg-sidebar-hover hover:text-sidebar-foreground"
              }`}
            >
              <span aria-hidden="true">{item.icon}</span>
              <span className="sr-only">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div
        role="img"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sidebar-border bg-sidebar-hover font-bold text-sidebar-foreground"
        title={`${userName} · ${userRoles.length ? userRoles.map((role) => roleLabels[role]).join(", ") : "Usuário"}`}
        aria-label={`${userName}, ${userRoles.length ? userRoles.map((role) => roleLabels[role]).join(", ") : "Usuário"}`}
      >
        {getInitials(userName)}
      </div>
    </aside>
  );
}
