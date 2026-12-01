import { formatDateTime } from "../format-date-time";
import type { OperatorPanelTask } from "../operator-panel.types";

type OperatorCompletedTasksProps = {
  tasks: OperatorPanelTask[];
};

export default function OperatorCompletedTasks({ tasks }: OperatorCompletedTasksProps) {
  if (tasks.length === 0) return null;

  return (
    <section className="mt-12 shrink-0 rounded-lg border border-neutral bg-background p-6 shadow-sm">
      <h3 className="mb-4 border-b border-neutral pb-2 text-xl font-bold text-foreground">Tarefas Concluídas</h3>
      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex flex-col justify-between gap-4 rounded-md border border-neutral bg-neutral-background p-4 lg:flex-row"
          >
            <div className="flex-1">
              <span className="block font-bold text-foreground sm:inline">
                OS {task.code}
              </span>
              <span className="font-semibold text-muted-foreground sm:ml-2">- {task.name}</span>

              {(task.operatorComments ?? task.observations[0]?.description) && (
                <p className="mt-2 rounded border border-neutral bg-background p-2 text-sm italic text-muted-foreground">
                  {task.operatorComments ?? task.observations[0]?.description}
                </p>
              )}
            </div>

            <div className="flex flex-col justify-center text-sm text-muted-foreground lg:items-end">
              <span>
                Início:{" "}
                <span className="font-medium">{task.startedAt ? formatDateTime(task.startedAt) : "N/A"}</span>
              </span>
              <span className="font-bold text-green-700">
                Concluído: {task.completedAt ? formatDateTime(task.completedAt) : ""}
              </span>
              {task.observations.filter(({ imgUrl }) => imgUrl).length > 0 && (
                <span className="mt-1 rounded bg-neutral px-2 py-1 text-xs font-semibold text-foreground">
                  {task.observations.filter(({ imgUrl }) => imgUrl).length} foto(s) anexada(s)
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
