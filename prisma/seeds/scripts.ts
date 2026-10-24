import prisma from "../../src/lib/prisma/prisma";
import EncryptionUtils from "../../src/lib/utils/encryption.utils";
import { DEFAULT_PASSWORD, userA, userB, userC, userD, userE, userF, userG, userH } from "./models/user";
import {
	adminRole,
	adminRoleB,
	operatorRole,
	operatorRoleB,
	operatorRoleC,
	operatorRoleD,
	supervisorRole,
	supervisorRoleB,
} from "./models/user-role";
import { enterpriseA, enterpriseB } from "./models/enterprise";
import { sectorA, sectorB, sectorC, sectorD, sectorE, sectorF, sectorG } from "./models/sector";
import {
	productionLineA,
	productionLineB,
	productionLineC,
	productionLineD,
	productionLineE,
	productionLineF,
} from "./models/production-line";
import {
	productionLineSectorA,
	productionLineSectorB,
	productionLineSectorC,
	productionLineSectorD,
	productionLineSectorE,
	productionLineSectorF,
	productionLineSectorG,
	productionLineSectorH,
	productionLineSectorI,
	productionLineSectorJ,
} from "./models/production-line-sector";
import { userSectorA, userSectorB, userSectorC, userSectorD, userSectorE, userSectorF, userSectorG } from "./models/user-sector";
import { clientA, clientB, clientC, clientD, clientE } from "./models/client";
import {
	productionOrderA,
	productionOrderB,
	productionOrderC,
	productionOrderD,
	productionOrderE,
	productionOrderF,
	productionOrderG,
} from "./models/production-order";
import { taskA, taskB, taskC, taskD, taskE, taskF, taskG, taskH } from "./models/task";
import { taskObservations } from "./models/task-observation";

export async function setSeedsInDB() {
  const password = await EncryptionUtils.encryptPassword(DEFAULT_PASSWORD);

  for (const enterprise of [enterpriseA, enterpriseB]) {
    await prisma.enterprise.upsert({ where: { id: enterprise.id }, update: enterprise, create: enterprise });
  }

  for (const user of [userA, userB, userC, userD, userE, userF, userG, userH]) {
    await prisma.user.upsert({
      where: { id: user.id },
      update: { name: user.name, email: user.email, password, active: true },
      create: { ...user, password },
    });
  }

  for (const userRole of [
    adminRole,
    supervisorRole,
    operatorRole,
    adminRoleB,
    supervisorRoleB,
    operatorRoleB,
    operatorRoleC,
    operatorRoleD,
  ]) {
    await prisma.userRole.upsert({ where: { id: userRole.id }, update: userRole, create: userRole });
  }

  for (const sector of [sectorA, sectorB, sectorC, sectorD, sectorE, sectorF, sectorG]) {
    await prisma.sector.upsert({
      where: { id: sector.id },
      update: sector,
      create: { ...sector, supervisorId: sector.id === sectorA.id ? supervisorRole.id : null },
    });
  }

  for (const userSector of [userSectorA, userSectorB, userSectorC, userSectorD, userSectorE, userSectorF, userSectorG]) {
    await prisma.userSector.upsert({ where: { id: userSector.id }, update: userSector, create: userSector });
  }

  for (const productionLine of [productionLineA, productionLineB, productionLineC, productionLineD, productionLineE, productionLineF]) {
    await prisma.productionLine.upsert({ where: { id: productionLine.id }, update: productionLine, create: productionLine });
  }

  for (const productionLineSector of [
    productionLineSectorA,
    productionLineSectorB,
    productionLineSectorC,
    productionLineSectorD,
    productionLineSectorE,
    productionLineSectorF,
    productionLineSectorG,
    productionLineSectorH,
    productionLineSectorI,
    productionLineSectorJ,
  ]) {
    await prisma.productionLine_Sector.upsert({
      where: { id: productionLineSector.id },
      update: productionLineSector,
      create: productionLineSector,
    });
  }

  for (const client of [clientA, clientB, clientC, clientD, clientE]) {
    await prisma.client.upsert({ where: { id: client.id }, update: client, create: client });
  }

  for (const productionOrder of [
    productionOrderA,
    productionOrderB,
    productionOrderC,
    productionOrderD,
    productionOrderE,
    productionOrderF,
    productionOrderG,
  ]) {
    await prisma.productionOrder.upsert({
      where: { id: productionOrder.id },
      update: productionOrder,
      create: productionOrder,
    });
  }

  for (const task of [taskA, taskB, taskC, taskD, taskE, taskF, taskG, taskH]) {
    await prisma.task.upsert({ where: { id: task.id }, update: task, create: task });
  }

  for (const taskObservation of taskObservations) {
    await prisma.taskObservation.upsert({
      where: { id: taskObservation.id },
      update: taskObservation,
      create: taskObservation,
    });
  }

}

export async function deleteSeedsFromDB() {
  await prisma.taskObservation.deleteMany();
  await prisma.task.deleteMany();
  await prisma.productionOrder.deleteMany();
  await prisma.client.deleteMany();
  await prisma.productionLine_Sector.deleteMany();
  await prisma.productionLine.deleteMany();
  await prisma.userSector.deleteMany();
  await prisma.sector.deleteMany();
  await prisma.userRole.deleteMany();
  await prisma.user.deleteMany();
  await prisma.enterprise.deleteMany();
}
