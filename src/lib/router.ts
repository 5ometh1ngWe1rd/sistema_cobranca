import { ParamKey } from "@/types/url.types";

export default class Router {
  private static readonly ASSESSMENT = `/[${ParamKey.LANGUAGE}]/initial-assessment`;
  private static readonly SYSTEM = `/[${ParamKey.LANGUAGE}]/system`;

  private static readonly ASSIGNEES = this.SYSTEM + "/assignees";
  private static readonly OBSERVATIONS = this.SYSTEM + "/observations";
  private static readonly EVIDENCES = this.SYSTEM + "/evidences";

  private static readonly DASHBOARD = this.SYSTEM + "/dashboard";
  private static readonly DASHBOARD_DEMANDS = this.DASHBOARD + "/demands";
  private static readonly DASHBOARD_TASKS = this.DASHBOARD + "/tasks";
  private static readonly DASHBOARD_CALENDAR = this.DASHBOARD + "/calendar";
  private static readonly DASHBOARD_SECTORS = this.DASHBOARD + "/sectors";
  private static readonly DASHBOARD_PRODUCTION_LINES = this.DASHBOARD + "/production-lines";
  private static readonly DASHBOARD_OPERATORS = this.DASHBOARD + "/operators";
  private static readonly DASHBOARD_CLIENTS = this.DASHBOARD + "/clients";
  private static readonly DASHBOARD_PRODUCTION_ORDERS = this.DASHBOARD + "/production-orders";
  private static readonly DASHBOARD_PRODUCTION_ORDER =
    this.DASHBOARD_PRODUCTION_ORDERS + `/[${ParamKey.PRODUCTION_ORDER_ID}]`;
  private static readonly PHASES = this.SYSTEM + "/phases";

  private static readonly ACTIONS = this.PHASES + `/[${ParamKey.ORG_PHASE_ID}]/actions`;
  private static readonly ACTION_ASSIGNEES = this.ASSIGNEES + `/actions/[${ParamKey.ORG_ACTION_ID}]`;

  private static readonly SUB_ACTIONS = this.ACTIONS + `/[${ParamKey.ORG_ACTION_ID}]/sub-actions`;
  private static readonly SUB_ACTION_ASSIGNEES = this.ACTION_ASSIGNEES + `/sub-actions/[${ParamKey.ORG_SUB_ACTION_ID}]`;

  private static readonly TASKS = this.SUB_ACTIONS + `/[${ParamKey.ORG_SUB_ACTION_ID}]/tasks`;
  private static readonly TASK_OBSERVATIONS = this.OBSERVATIONS + `/tasks/[${ParamKey.ORG_TASK_ID}]`;
  private static readonly TASK_EVIDENCES = this.EVIDENCES + `/tasks/[${ParamKey.ORG_TASK_ID}]`;
  private static readonly TASK_ASSIGNEES =
    this.ASSIGNEES + `/sub-actions/[${ParamKey.ORG_SUB_ACTION_ID}]/tasks/[${ParamKey.ORG_TASK_ID}]`;

  private static readonly USERS = this.SYSTEM + `/team/users`;
  private static readonly SECTORS = this.SYSTEM + `/team/sectors`;

  public static getAssessmentPathname = (lang: string) => this.ASSESSMENT.replace(`[${ParamKey.LANGUAGE}]`, lang);

  public static getDashboardPathname = (lang: string) => this.DASHBOARD.replace(`[${ParamKey.LANGUAGE}]`, lang);

  public static getDashboardDemandsPathname = (lang: string) =>
    this.DASHBOARD_DEMANDS.replace(`[${ParamKey.LANGUAGE}]`, lang);

  public static getDashboardTasksPathname = (lang: string) =>
    this.DASHBOARD_TASKS.replace(`[${ParamKey.LANGUAGE}]`, lang);

  public static getDashboardCalendarPathname = (lang: string) =>
    this.DASHBOARD_CALENDAR.replace(`[${ParamKey.LANGUAGE}]`, lang);

  public static getDashboardSectorsPathname = (lang: string) =>
    this.DASHBOARD_SECTORS.replace(`[${ParamKey.LANGUAGE}]`, lang);

  public static getDashboardProductionLinesPathname = (lang: string) =>
    this.DASHBOARD_PRODUCTION_LINES.replace(`[${ParamKey.LANGUAGE}]`, lang);

  public static getDashboardOperatorsPathname = (lang: string) =>
    this.DASHBOARD_OPERATORS.replace(`[${ParamKey.LANGUAGE}]`, lang);

  public static getDashboardClientsPathname = (lang: string) =>
    this.DASHBOARD_CLIENTS.replace(`[${ParamKey.LANGUAGE}]`, lang);

  public static getDashboardProductionOrdersPathname = (lang: string) =>
    this.DASHBOARD_PRODUCTION_ORDERS.replace(`[${ParamKey.LANGUAGE}]`, lang);

  public static getDashboardProductionOrderPathname = (lang: string, productionOrderId: string) =>
    this.DASHBOARD_PRODUCTION_ORDER.replace(`[${ParamKey.LANGUAGE}]`, lang).replace(
      `[${ParamKey.PRODUCTION_ORDER_ID}]`,
      productionOrderId
    );

  public static getActionsPathname = (lang: string, phaseId: string) =>
    this.ACTIONS.replace(`[${ParamKey.LANGUAGE}]`, lang).replace(`[${ParamKey.ORG_PHASE_ID}]`, phaseId);

  public static getActionsAssigneesPathname = (lang: string, actionId: string) =>
    this.ACTION_ASSIGNEES.replace(`[${ParamKey.LANGUAGE}]`, lang).replace(`[${ParamKey.ORG_ACTION_ID}]`, actionId);

  public static getSubActionsPathname = (lang: string, phaseId: string, actionId: string) =>
    this.SUB_ACTIONS.replace(`[${ParamKey.LANGUAGE}]`, lang)
      .replace(`[${ParamKey.ORG_PHASE_ID}]`, phaseId)
      .replace(`[${ParamKey.ORG_ACTION_ID}]`, actionId);

  public static getSubActionsAssigneesPathname = (lang: string, actionId: string, subActionId: string) =>
    this.SUB_ACTION_ASSIGNEES.replace(`[${ParamKey.LANGUAGE}]`, lang)
      .replace(`[${ParamKey.ORG_ACTION_ID}]`, actionId)
      .replace(`[${ParamKey.ORG_SUB_ACTION_ID}]`, subActionId);

  public static getTasksPathname = (lang: string, phaseId: string, actionId: string, subActionId: string) =>
    this.TASKS.replace(`[${ParamKey.LANGUAGE}]`, lang)
      .replace(`[${ParamKey.ORG_PHASE_ID}]`, phaseId)
      .replace(`[${ParamKey.ORG_ACTION_ID}]`, actionId)
      .replace(`[${ParamKey.ORG_SUB_ACTION_ID}]`, subActionId);

  public static getTaskObservationsPathname = (lang: string, taskId: string) =>
    this.TASK_OBSERVATIONS.replace(`[${ParamKey.LANGUAGE}]`, lang).replace(`[${ParamKey.ORG_TASK_ID}]`, taskId);

  public static getTaskEvidencesPathname = (lang: string, taskId: string) =>
    this.TASK_EVIDENCES.replace(`[${ParamKey.LANGUAGE}]`, lang).replace(`[${ParamKey.ORG_TASK_ID}]`, taskId);

  public static getTasksAssigneesPathname = (lang: string, subActionId: string, taskId: string) =>
    this.TASK_ASSIGNEES.replace(`[${ParamKey.LANGUAGE}]`, lang)
      .replace(`[${ParamKey.ORG_SUB_ACTION_ID}]`, subActionId)
      .replace(`[${ParamKey.ORG_TASK_ID}]`, taskId);

  public static getUsersPathname = (lang: string) => this.USERS.replace(`[${ParamKey.LANGUAGE}]`, lang);
  public static getSectorsPathname = (lang: string) => this.SECTORS.replace(`[${ParamKey.LANGUAGE}]`, lang);
}
