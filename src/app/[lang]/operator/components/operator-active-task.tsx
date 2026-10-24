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
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/90 p-4 backdrop-blur-sm sm:items-center sm:p-6">
      <div className="animate-in fade-in zoom-in my-auto flex w-full max-w-4xl flex-col gap-6 rounded-2xl bg-white p-6 shadow-2xl duration-200 sm:p-8">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-200 pb-4 sm:flex-row">
          <div>
            <span className="mb-3 inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-bold uppercase tracking-wider text-blue-800">
              Em Execução
            </span>
            <h2 className="text-3xl font-bold text-slate-900">
              OS {task.code} - {task.name}
            </h2>
            <div className="mt-2 flex gap-4 text-sm text-slate-500">
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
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
          <div className="shrink-0 rounded-lg border border-orange-200 bg-orange-100 px-4 py-2 font-semibold text-orange-800">
            ⏱️ Prazo: {formatDateTime(task.deadline)}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <h3 className="mb-2 text-lg font-bold text-slate-700">Instruções:</h3>
            <p className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-lg leading-relaxed text-slate-600">
              {task.description}
            </p>
          </div>

          <div>
            <h3 className="mb-2 text-lg font-bold text-slate-700">Referência Visual:</h3>
            <div className="flex gap-4">
              {task.pieceImageUrl ? (
                <Image
                  src={task.pieceImageUrl}
                  alt="Referência"
                  width={96}
                  height={96}
                  className="h-24 w-24 rounded-md border border-slate-300 object-cover"
                />
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-md border-2 border-dashed border-slate-300 bg-slate-50 p-1 text-center text-xs text-slate-400">
                  Sem Imagem
                </div>
              )}
              {task.techDrawingLink && (
                <a
                  href={task.techDrawingLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 flex-col items-center justify-center rounded-md border border-slate-300 bg-slate-100 px-4 py-2 font-medium text-slate-800 transition-colors hover:bg-slate-200"
                >
                  <span className="text-2xl">📐</span>
                  <span className="mt-1 text-sm">Desenho Técnico</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <hr className="border-slate-200" />

        <div className="flex flex-col gap-6 rounded-xl border border-slate-200 bg-slate-50 p-6">
          <h3 className="flex items-center gap-2 text-xl font-bold text-slate-800">
            <span>📋</span> Dados de Conclusão da Peça
          </h3>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="flex flex-col">
              <label htmlFor="comments" className="mb-2 font-semibold text-slate-700">
                Observações / Medidas Finais:
              </label>
              <textarea
                id="comments"
                rows={4}
                value={comments}
                onChange={(event) => onCommentsChange(event.target.value)}
                placeholder="Ex: Peça finalizada. Diâmetro aferido em 45.02mm."
                className="w-full resize-none rounded-lg border border-slate-300 p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <div className="flex flex-col">
              <label className="mb-2 font-semibold text-slate-700">Comprovação Visual (Fotos):</label>
              <p className="rounded-lg border border-dashed border-slate-300 bg-white p-4 text-sm text-slate-500">
                O envio de fotos será disponibilizado na próxima etapa.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col-reverse gap-4 sm:flex-row">
          <button
            onClick={() => onPause(task.id)}
            disabled={isPending}
            className="w-full rounded-lg bg-slate-200 py-4 text-lg font-bold text-slate-700 transition-all hover:bg-slate-300 active:scale-95 sm:w-1/3"
          >
            {isPending ? "Salvando..." : "Pausar / Voltar"}
          </button>
          <button
            onClick={() => onComplete(task.id)}
            disabled={isPending}
            className="flex w-full items-center justify-center gap-3 rounded-lg bg-green-600 py-4 text-2xl font-bold text-white shadow-lg transition-all hover:bg-green-500 active:scale-95 sm:w-2/3"
          >
            <span>✓</span> {isPending ? "Salvando..." : "FINALIZAR PEÇA"}
          </button>
        </div>
      </div>
    </div>
  );
}
