import { ACTION, Audit, Table } from "@prisma/client";

export type FindManyAuditParams = {
	dataId?: Audit["dataId"];
	userId?: Audit["userId"];
	enterpriseId?: Audit["enterpriseId"];
	action?: ACTION;
	table?: Table;
};

export type FindUniqueAuditParams = {
	auditId: Audit["id"];
};

export type CreateAuditParams = {
	dataId: Audit["dataId"];
	data: Audit["data"];
	action: ACTION;
	table: Table;
	userId: Audit["userId"];
	enterpriseId: Audit["enterpriseId"];
};

export type DeleteAuditParams = FindUniqueAuditParams;