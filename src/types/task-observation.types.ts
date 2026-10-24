import { TaskObservation } from "@prisma/client";

export type FindManyTaskObservationParams = {
	taskId?: TaskObservation["taskId"];
	operatorId?: TaskObservation["operatorId"];
};

export type FindUniqueTaskObservationParams = {
	taskObservationId: TaskObservation["id"];
};

export type CreateTaskObservationParams = {
	description: TaskObservation["description"];
	operatorId: TaskObservation["operatorId"];
	taskId: TaskObservation["taskId"];
	imgUrl?: TaskObservation["imgUrl"];
	techDrawingLink?: TaskObservation["techDrawingLink"];
};

export type UpdateTaskObservationParams = {
	taskObservationId: TaskObservation["id"];
	description?: TaskObservation["description"];
	operatorId?: TaskObservation["operatorId"];
	taskId?: TaskObservation["taskId"];
	imgUrl?: TaskObservation["imgUrl"];
	techDrawingLink?: TaskObservation["techDrawingLink"];
};

export type DeleteTaskObservationParams = FindUniqueTaskObservationParams;