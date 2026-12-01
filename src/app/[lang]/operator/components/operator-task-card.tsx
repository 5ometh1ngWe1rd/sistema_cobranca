import { formatDateTime } from "../format-date-time";
import type { OperatorPanelTask } from "../operator-panel.types";
import { FlagIcon } from "@/ui/icon";
import { priorityColor } from "@/components/combobox/descriptive-combobox/types";
import { useDictionary } from "@/hooks";

type OperatorTaskCardProps = {
  task: OperatorPanelTask;
  onStart: (taskId: string) => void;
  isPending: boolean;
};

export default function OperatorTaskCard({ task, onStart, isPending }: OperatorTaskCardProps) {
  const { dictionary } = useDictionary();

  return (
    <div className="flex flex-col justify-between rounded-xl border-2 border-neutral bg-background p-6 shadow-md transition-all hover:border-primary">
      <div>
        <div className="mb-4 flex items-start justify-between border-b border-neutral pb-3">
          <div>
            <span className="text-sm font-bold tracking-wider text-muted-foreground">
              OS {task.code}
            </span>
            <div className="mt-1 text-sm text-muted-foreground">
              Atribuído por <span className="font-medium text-foreground">{task.assignerName ?? "Não informado"}</span>
            </div>
          </div>
        </div>

        <div className="mb-5 flex items-center gap-2 rounded-md border border-orange-200 bg-orange-100 px-3 py-2 text-sm font-semibold text-orange-800">
          <span>⏱️</span> Prazo: {formatDateTime(task.deadline)}
        </div>

        <div className="mb-4 inline-flex items-center gap-2 rounded-md bg-neutral-background px-3 py-2 text-sm font-semibold text-foreground">
          <FlagIcon className={priorityColor[task.priority]} />
          <span>{dictionary.translate(task.priority)}</span>
        </div>

        <h3 className="mb-3 text-2xl font-bold">{task.name}</h3>
        <p className="mb-8 line-clamp-2 text-lg text-muted-foreground">{task.description}</p>
      </div>

      <div className="mt-auto">
        <button
          onClick={() => onStart(task.id)}
          disabled={isPending}
          className="w-full rounded-lg bg-primary py-4 text-xl font-bold text-primary-foreground shadow-md transition-all hover:opacity-90 active:scale-95"
        >
          Começar Tarefa
        </button>
      </div>
    </div>
  );
}
