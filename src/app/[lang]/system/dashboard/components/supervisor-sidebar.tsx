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
    {
      id: "clients",
      label: "Clientes",
      icon: "🤝",
      href: Router.getDashboardClientsPathname(lang),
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
    <aside className="relative z-50 h-full w-[4.5rem] shrink-0 text-sidebar-foreground">
      <div className="group absolute inset-y-0 left-0 z-50 flex w-[4.5rem] flex-col items-center gap-4 bg-sidebar py-4 shadow-lg transition-[width] duration-300 ease-out hover:w-64">
        <OrganizationLogo
          name={enterpriseName}
          imageUrl={enterpriseImageUrl}
          popoverSide="right"
          className="!h-11 !w-11 !min-w-0 !justify-center !rounded-full !bg-background !p-0 !text-sidebar-foreground hover:!bg-sidebar-hover group-hover:!w-full group-hover:!justify-start group-hover:!rounded-xl group-hover:!px-2 [&>span:last-child]:hidden group-hover:[&>span:last-child]:block"
        />

        <nav
          aria-label="Navegação principal"
          className="navigation-widget-list flex min-h-0 w-full flex-1 flex-col items-center gap-3 overflow-y-auto overscroll-contain px-2 py-1 group-hover:items-stretch"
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
                className={`flex h-11 w-11 shrink-0 items-center justify-center gap-3 rounded-full text-xl transition duration-200 ease-out hover:scale-105 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background group-hover:w-full group-hover:justify-start group-hover:rounded-xl group-hover:px-3 ${
                  isActive
                    ? "bg-sidebar-active text-sidebar-active-foreground shadow-sm"
                    : "text-sidebar-muted hover:bg-sidebar-hover hover:text-sidebar-foreground"
                }`}
              >
                <span aria-hidden="true" className="shrink-0">{item.icon}</span>
                <span className="hidden truncate text-sm font-medium group-hover:inline">{item.label}</span>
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
      </div>
    </aside>
  );
}
