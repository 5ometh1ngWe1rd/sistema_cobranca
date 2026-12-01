import Image from "next/image";
import { formatDateTime } from "../format-date-time";
import type { OperatorPanelTask } from "../operator-panel.types";
import { FlagIcon } from "@/ui/icon";
import { priorityColor } from "@/components/combobox/descriptive-combobox/types";
import { useDictionary } from "@/hooks";

type OperatorActiveTaskProps = {
  task: OperatorPanelTask;
  comments: string;
  onCommentsChange: (comments: string) => void;
  onPause: (taskId: string) => void;
  onComplete: (taskId: string) => void;
  isPending: boolean;
};

export default function OperatorActiveTask({
  task,
  comments,
  onCommentsChange,
  onPause,
  onComplete,
  isPending,
}: OperatorActiveTaskProps) {
  const { dictionary } = useDictionary();

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-dark/90 p-4 backdrop-blur-sm sm:items-center sm:p-6">
      <div className="animate-in fade-in zoom-in my-auto flex w-full max-w-4xl flex-col gap-6 rounded-2xl bg-background p-6 shadow-2xl duration-200 sm:p-8">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-neutral pb-4 sm:flex-row">
          <div>
            <span className="mb-3 inline-block rounded-full bg-info-background px-3 py-1 text-sm font-bold uppercase tracking-wider text-info-foreground">
              Em Execução
            </span>
            <h2 className="text-3xl font-bold text-foreground">
              OS {task.code} - {task.name}
            </h2>
            <div className="mt-2 flex gap-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                <FlagIcon className={priorityColor[task.priority]} />
                {dictionary.translate(task.priority)}
              </span>
              <span>
                Atribuído por: <strong>{task.assignerName ?? "Não informado"}</strong>
              </span>
              <span>
                Iniciado às: <strong>{task.startedAt ? formatDateTime(task.startedAt) : "N/A"}</strong>
              </span>
            </div>
          </div>
          <div className="shrink-0 rounded-lg border border-warning bg-warning-background px-4 py-2 font-semibold text-warning-foreground">
            ⏱️ Prazo: {formatDateTime(task.deadline)}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <h3 className="mb-2 text-lg font-bold text-foreground">Instruções:</h3>
            <p className="rounded-lg border border-neutral bg-neutral-background p-4 text-lg leading-relaxed text-muted-foreground">
              {task.description}
            </p>
          </div>

          <div>
            <h3 className="mb-2 text-lg font-bold text-foreground">Referência Visual:</h3>
            <div className="flex gap-4">
              {task.pieceImageUrl ? (
                <Image
                  src={task.pieceImageUrl}
                  alt="Referência"
                  width={96}
                  height={96}
                  className="h-24 w-24 rounded-md border border-neutral object-cover"
                />
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-md border-2 border-dashed border-neutral bg-neutral-background p-1 text-center text-xs text-muted-foreground">
                  Sem Imagem
                </div>
              )}
              {task.techDrawingLink && (
                <a
                  href={task.techDrawingLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 flex-col items-center justify-center rounded-md border border-neutral bg-neutral-background px-4 py-2 font-medium text-foreground transition-colors hover:bg-secondary-background"
                >
                  <span className="text-2xl">📐</span>
                  <span className="mt-1 text-sm">Desenho Técnico</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <hr className="border-neutral" />

        <div className="flex flex-col gap-6 rounded-xl border border-neutral bg-neutral-background p-6">
          <h3 className="flex items-center gap-2 text-xl font-bold text-foreground">
            <span>📋</span> Dados de Conclusão da Peça
          </h3>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="flex flex-col">
              <label htmlFor="comments" className="mb-2 font-semibold text-foreground">
                Observações / Medidas Finais:
              </label>
              <textarea
                id="comments"
                rows={4}
                value={comments}
                onChange={(event) => onCommentsChange(event.target.value)}
                placeholder="Ex: Peça finalizada. Diâmetro aferido em 45.02mm."
                className="w-full resize-none rounded-lg border border-neutral bg-background p-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              ></textarea>
            </div>

            <div className="flex flex-col">
              <label className="mb-2 font-semibold text-foreground">Comprovação Visual (Fotos):</label>
              <p className="rounded-lg border border-dashed border-neutral bg-background p-4 text-sm text-muted-foreground">
                O envio de fotos será disponibilizado na próxima etapa.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col-reverse gap-4 sm:flex-row">
          <button
            onClick={() => onPause(task.id)}
            disabled={isPending}
            className="w-full rounded-lg bg-neutral py-4 text-lg font-bold text-foreground transition-all hover:bg-secondary-background active:scale-95 sm:w-1/3"
          >
            {isPending ? "Salvando..." : "Pausar / Voltar"}
          </button>
          <button
            onClick={() => onComplete(task.id)}
            disabled={isPending}
            className="flex w-full items-center justify-center gap-3 rounded-lg bg-success py-4 text-2xl font-bold text-light-foreground shadow-lg transition-all hover:opacity-90 active:scale-95 sm:w-2/3"
          >
            <span>✓</span> {isPending ? "Salvando..." : "FINALIZAR PEÇA"}
          </button>
        </div>
      </div>
    </div>
  );
}
