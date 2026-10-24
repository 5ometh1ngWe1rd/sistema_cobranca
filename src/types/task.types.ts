import { Priority, Task, TaskStatusType } from "@prisma/client";

export type FindManyTaskParams = {
  sectorId?: Task["sectorId"];
  code?: Task["code"];
  productionOrderId?: Task["productionOrderId"];
  operatorId?: Task["operatorId"];
  assignerId?: Task["assignerId"];
  status?: TaskStatusType;
  priority?: Priority;
  search?: string;
};

export type FindUniqueTaskParams = {
  taskId: Task["id"];
};

export type CreateTaskParams = {
  name: Task["name"];
  description: Task["description"];
  priority: Priority;
  stepOrder: Task["stepOrder"];
  deadline: Task["deadline"];
  sectorId: Task["sectorId"];
  productionOrderId: Task["productionOrderId"];
  status?: TaskStatusType;
  pieceImageUrl?: Task["pieceImageUrl"];
  techDrawingLink?: Task["techDrawingLink"];
  operatorId?: Task["operatorId"];
  assignerId?: Task["assignerId"];
};

export type UpdateTaskParams = {
  taskId: Task["id"];
  name?: Task["name"];
  description?: Task["description"];
  priority?: Priority;
  stepOrder?: Task["stepOrder"];
  status?: TaskStatusType;
  deadline?: Task["deadline"];
  startedAt?: Task["startedAt"];
  completedAt?: Task["completedAt"];
  approved?: Task["approved"];
  approvedBy?: Task["approvedBy"];
  pieceImageUrl?: Task["pieceImageUrl"];
  techDrawingLink?: Task["techDrawingLink"];
  operatorId?: Task["operatorId"];
  assignerId?: Task["assignerId"];
  sectorId?: Task["sectorId"];
  productionOrderId?: Task["productionOrderId"];
};

export type DeleteTaskParams = FindUniqueTaskParams;
