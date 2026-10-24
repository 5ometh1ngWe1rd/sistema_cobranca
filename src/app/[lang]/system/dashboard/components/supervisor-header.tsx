import DashboardHeaderActions from "./dashboard-header-actions";

type SupervisorHeaderProps = {
  hasProductionLines?: boolean;
  allLinesOperating?: boolean;
  showPlantStatus?: boolean;
  title?: string;
  subtitle?: string;
};

export default function SupervisorHeader({
  hasProductionLines = false,
  allLinesOperating = false,
  showPlantStatus = false,
  title = "Visão Geral da Produção",
  subtitle = "Acompanhamento em tempo real do chão de fábrica",
}: SupervisorHeaderProps) {
  const plantStatus = !hasProductionLines
    ? "Nenhuma linha cadastrada"
    : allLinesOperating
      ? "Planta Operando Normalmente"
      : "Planta fora da operação normal";

  return (
    <header className="grid shrink-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-neutral bg-background px-4 py-4 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:px-8 sm:py-5">
      <div className="min-w-0">
        <h1 className="text-2xl font-bold text-foreground">{title}</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>
      </div>
      {showPlantStatus && (
        <div className="col-span-2 row-start-2 flex justify-self-center sm:col-span-1 sm:col-start-2 sm:row-start-1">
          <span
            className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold ${
              allLinesOperating
                ? "border-success bg-success-background text-success-foreground"
                : "border-warning bg-warning-background text-warning-foreground"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                allLinesOperating ? "animate-ping bg-success" : "bg-warning"
              }`}
            />
            {plantStatus}
          </span>
        </div>
      )}
      <div className="col-start-2 row-start-1 justify-self-end sm:col-start-3">
        <DashboardHeaderActions />
      </div>
    </header>
  );
}
