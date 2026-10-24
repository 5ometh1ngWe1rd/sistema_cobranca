import type { OperatorTask } from "@/types/operator.types";

export type OperatorPanelTask = Omit<OperatorTask, "startedAt" | "completedAt"> & {
  startedAt: Date | string | null;
  completedAt: Date | string | null;
  operatorComments?: string;
};
