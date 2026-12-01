"use client";

import { BusinessTaskStatus } from "@prisma/client";
import { MouseEvent as ReactMouseEvent, useEffect, useRef, useState } from "react";
import { updateBusinessTaskStatus } from "@/lib/actions/business-management";
import {
  formatManagementDate,
  getBusinessTaskStatusLabel,
  getPriorityLabel,
} from "@/lib/utils/business-management";

type DashboardTask = {
  id: string;
  title: string;
  status: BusinessTaskStatus;
  dueDate: Date | null;
  demand: { title: string; priority: "HIGH" | "MEDIUM" | "LOW" | "NO_PRIORITY" };
  assignee: { user: { name: string } } | null;
};

type DashboardTaskBoardsProps = {
  language: string;
  selectedDate: Date;
  tasks: DashboardTask[];
  completedTasks: DashboardTask[];
};

type TaskContextMenu = { taskId: string; x: number; y: number } | null;

export default function DashboardTaskBoards({
  language,
  selectedDate,
  tasks,
  completedTasks,
}: DashboardTaskBoardsProps) {
  const english = language === "enUs";
  const contextMenuRef = useRef<HTMLDivElement>(null);
  const [contextMenu, setContextMenu] = useState<TaskContextMenu>(null);

  useEffect(() => {
    if (!contextMenu) return;

    function closeOnOutsideClick(event: PointerEvent) {
      if (!contextMenuRef.current?.contains(event.target as Node)) setContextMenu(null);
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setContextMenu(null);
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [contextMenu]);

  function showTaskMenu(event: ReactMouseEvent<HTMLLIElement>, taskId: string) {
    event.preventDefault();
    setContextMenu({
      taskId,
      x: Math.max(8, Math.min(event.clientX, window.innerWidth - 210)),
      y: Math.max(8, Math.min(event.clientY, window.innerHeight - 64)),
    });
  }

  return (
    <div className="space-y-6">
      <TaskBoard
        title={english ? "Today’s priorities" : "Prioridades do dia"}
        description={
          english
            ? "Pending tasks and commitments for the selected date."
            : "Pendências e compromissos da data selecionada."
        }
        emptyMessage={english ? "No pending items for this date." : "Nenhuma pendência para esta data."}
        tasks={tasks}
        language={language}
        selectedDate={selectedDate}
        onTaskContextMenu={showTaskMenu}
      />
      <TaskBoard
        title={
          english
            ? `Tasks completed on day ${selectedDate.getUTCDate()}`
            : `Tarefas concluídas do dia ${selectedDate.getUTCDate()}`
        }
        description={english ? "Tasks completed today." : "Tarefas concluídas hoje."}
        emptyMessage={english ? "No tasks completed today." : "Nenhuma tarefa concluída hoje."}
        tasks={completedTasks}
        language={language}
        selectedDate={selectedDate}
        completed
      />

      {contextMenu && (
        <div
          ref={contextMenuRef}
          role="menu"
          className="fixed z-50 min-w-48 rounded-lg border border-neutral bg-background p-1 shadow-lg"
          style={{ left: contextMenu.x, top: contextMenu.y }}
        >
          <form
            action={async (formData) => {
              await updateBusinessTaskStatus(formData);
              setContextMenu(null);
            }}
            role="none"
          >
            <input type="hidden" name="lang" value={language} />
            <input type="hidden" name="taskId" value={contextMenu.taskId} />
            <input type="hidden" name="status" value={BusinessTaskStatus.DONE} />
            <button
              type="submit"
              role="menuitem"
              className="w-full rounded-md px-3 py-2 text-left text-sm text-foreground hover:bg-neutral-background focus:bg-neutral-background focus:outline-none"
            >
              {english ? "Mark as completed" : "Marcar como concluída"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

function TaskBoard({
  title,
  description,
  emptyMessage,
  tasks,
  language,
  selectedDate,
  onTaskContextMenu,
  completed = false,
}: {
  title: string;
  description: string;
  emptyMessage: string;
  tasks: DashboardTask[];
  language: string;
  selectedDate: Date;
  onTaskContextMenu?: (event: ReactMouseEvent<HTMLLIElement>, taskId: string) => void;
  completed?: boolean;
}) {
  const english = language === "enUs";
  const selectedDayStart = Date.UTC(
    selectedDate.getUTCFullYear(),
    selectedDate.getUTCMonth(),
    selectedDate.getUTCDate()
  );

  return (
    <section aria-label={title} className="rounded-2xl border border-neutral bg-background p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground">{title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </div>
        <span className="rounded-full bg-primary-background px-3 py-1 text-xs font-semibold text-primary">
          {tasks.length}
        </span>
      </div>

      {tasks.length === 0 ? (
        <p className="rounded-xl bg-neutral-background px-4 py-6 text-center text-sm text-muted-foreground">
          {emptyMessage}
        </p>
      ) : (
        <ul className="divide-y divide-neutral">
          {tasks.map((task) => {
            const isOverdue = task.dueDate !== null && task.dueDate.getTime() < selectedDayStart;

            return (
              <li
                key={task.id}
                className="flex items-start gap-3 py-4 first:pt-2 last:pb-2"
                onContextMenu={
                  onTaskContextMenu ? (event) => onTaskContextMenu(event, task.id) : undefined
                }
              >
                <span
                  aria-hidden="true"
                  className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${completed ? "bg-success" : "bg-primary"}`}
                />
                <div className="min-w-0 flex-1">
                  <p className={`truncate font-medium text-foreground ${completed ? "line-through" : ""}`}>
                    {task.title}
                  </p>
                  <p className="mt-1 truncate text-xs text-muted-foreground">
                    {task.demand.title}
                    {" · "}
                    {task.assignee?.user.name ?? (english ? "Unassigned" : "Sem responsável")}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <span className="inline-block rounded-full bg-info-background px-2.5 py-1 text-xs font-medium text-info-foreground">
                    {getPriorityLabel(task.demand.priority, language)}
                  </span>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {completed
                      ? getBusinessTaskStatusLabel(BusinessTaskStatus.DONE, language)
                      : task.dueDate
                        ? isOverdue
                          ? `${english ? "Overdue" : "Atrasada"} · ${formatManagementDate(task.dueDate, language)}`
                          : formatManagementDate(task.dueDate, language)
                        : getBusinessTaskStatusLabel(task.status, language)}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

