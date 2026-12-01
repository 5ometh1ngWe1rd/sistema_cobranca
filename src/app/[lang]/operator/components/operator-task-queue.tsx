import type { OperatorPanelTask } from "../operator-panel.types";
import OperatorTaskCard from "./operator-task-card";

type OperatorTaskQueueProps = {
  tasks: OperatorPanelTask[];
  onStart: (taskId: string) => void;
  isPending: boolean;
};

export default function OperatorTaskQueue({ tasks, onStart, isPending }: OperatorTaskQueueProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {tasks.length === 0 ? (
        <div className="col-span-full rounded-lg border-2 border-dashed border-neutral bg-background py-16 text-center">
          <span className="mb-4 block text-5xl">🏆</span>
          <h2 className="text-3xl font-semibold text-foreground">Fila Limpa!</h2>
          <p className="mt-2 text-lg text-muted-foreground">Todas as tarefas pendentes foram concluídas.</p>
        </div>
      ) : (
        tasks.map((task) => (
          <OperatorTaskCard key={task.id} task={task} onStart={onStart} isPending={isPending} />
        ))
      )}
    </div>
  );
}
