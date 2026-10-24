import type { LineStatus, SectorStatus } from "@prisma/client";

export type SupervisorDashboardSector = {
  id: string;
  name: string;
  linesCount: number;
  activeOperators: number;
  status: SectorStatus;
};

export type SupervisorDashboardProductionLine = {
  id: string;
  code: string;
  name: string;
  sectors: string;
  status: LineStatus;
  active: boolean;
  currentOrders: string;
  operators: string;
};
