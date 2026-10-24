import type { Task, TaskObservation } from "@prisma/client";
import type { Translation } from "@/dictionary/translations/translation.types";

export type OperatorTaskObservation = Pick<
  TaskObservation,
  "id" | "description" | "imgUrl" | "techDrawingLink" | "createdAt"
> & {
  operatorName: string;
};

export type OperatorTask = Pick<
  Task,
  | "id"
  | "code"
  | "name"
  | "description"
  | "priority"
  | "status"
  | "deadline"
  | "createdAt"
  | "startedAt"
  | "completedAt"
  | "pieceImageUrl"
  | "techDrawingLink"
> & {
  assignerName: string | null;
  productionOrderCode: string;
  sectorName: string;
  observations: OperatorTaskObservation[];
};

export type OperatorDashboardData = {
  tasks: OperatorTask[];
};

export type CompleteOperatorTaskInput = {
  taskId: Task["id"];
  description: TaskObservation["description"];
  imgUrl?: TaskObservation["imgUrl"];
  techDrawingLink?: TaskObservation["techDrawingLink"];
};

export type OperatorTaskMutationInput =
  | { taskId: Task["id"]; operation: "start" | "pause" }
  | { taskId: Task["id"]; operation: "complete"; description: string };

export type OperatorTaskMutationResult =
  | {
      success: true;
      status: Task["status"];
      startedAt: Task["startedAt"];
      completedAt: Task["completedAt"];
      observation: OperatorTaskObservation | null;
    }
  | { success: false; error: keyof Translation };
