"use client";

import { TaskStatusType } from "@prisma/client";
import { useState } from "react";
import { useDictionary } from "@/hooks";
import { mutateOperatorTask } from "@/lib/actions/operator";
import OperatorActiveTask from "./components/operator-active-task";
import OperatorCompletedTasks from "./components/operator-completed-tasks";
import OperatorHeader from "./components/operator-header";
import OperatorTaskQueue from "./components/operator-task-queue";
import type { OperatorPanelTask } from "./operator-panel.types";
import type { OperatorTaskMutationInput } from "@/types/operator.types";

type OperatorPanelProps = {
  initialTasks: OperatorPanelTask[];
  organization: {
    name: string;
    imageUrl: string | null | undefined;
  };
  profile: {
    userName: string;
    userId: string;
    orgId: string;
    email: string;
    srcProfileImage: string | null;
  };
};

export default function OperatorPanel({ initialTasks, organization, profile }: OperatorPanelProps) {
  const [tasks, setTasks] = useState<OperatorPanelTask[]>(initialTasks);
  const [comments, setComments] = useState("");
  const [pendingTaskId, setPendingTaskId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const { dictionary } = useDictionary();

  const activeTask = tasks.find((task) => task.status === TaskStatusType.IN_PROGRESS);
  const pendingTasks = tasks.filter(
    (task) => task.status === TaskStatusType.NOT_STARTED || task.status === TaskStatusType.PENDING
  );
  const completedTasks = tasks.filter(
    (task) =>
      task.status === TaskStatusType.COMPLETED ||
      task.status === TaskStatusType.PENDING_APPROVAL ||
      task.status === TaskStatusType.APPROVED
  );
  const completedTodayCount = completedTasks.filter((task) => {
    if (!task.completedAt) return false;
    const completedAt = new Date(task.completedAt);
    const today = new Date();
    return (
      completedAt.getDate() === today.getDate() &&
      completedAt.getMonth() === today.getMonth() &&
      completedAt.getFullYear() === today.getFullYear()
    );
  }).length;

  const runTaskMutation = async (input: OperatorTaskMutationInput) => {
    if (pendingTaskId) return;
    setPendingTaskId(input.taskId);
    setActionError(null);

    try {
      const result = await mutateOperatorTask(input);
      if (!result.success) {
        setActionError(dictionary.translate(result.error));
        return;
      }

      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === input.taskId
            ? {
                ...task,
                status: result.status,
                startedAt: result.startedAt,
                completedAt: result.completedAt,
                observations: result.observation ? [result.observation, ...task.observations] : task.observations,
                operatorComments:
                  input.operation === "complete" ? input.description.trim() || undefined : task.operatorComments,
              }
            : task
        )
      );

      if (input.operation === "start") setComments("");
    } catch (error) {
      console.error("Failed to update operator task", error);
      setActionError(dictionary.translate("oneUnexpectedErrorOccurredPleaseTryAgainLater"));
    } finally {
      setPendingTaskId(null);
    }
  };

  const startTask = (taskId: string) => runTaskMutation({ taskId, operation: "start" });
  const pauseTask = (taskId: string) => runTaskMutation({ taskId, operation: "pause" });
  const completeTask = (taskId: string) =>
    runTaskMutation({ taskId, operation: "complete", description: comments });

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-primary-background font-sans text-foreground">
      <OperatorHeader completedCount={completedTodayCount} profile={profile} organization={organization} />

      <div className="flex-1 overflow-y-auto p-6">
        {activeTask && (
          <OperatorActiveTask
            task={activeTask}
            comments={comments}
            onCommentsChange={setComments}
            onPause={pauseTask}
            onComplete={completeTask}
            isPending={pendingTaskId !== null}
          />
        )}

        <div className={activeTask ? "pointer-events-none opacity-30" : ""}>
          {actionError && (
            <p
              role="alert"
              className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-800"
            >
              {actionError}
            </p>
          )}
          <main className="shrink-0 flex-grow">
            <OperatorTaskQueue tasks={pendingTasks} onStart={startTask} isPending={pendingTaskId !== null} />
          </main>
          <OperatorCompletedTasks tasks={completedTasks} />
        </div>
      </div>
    </div>
  );
}
