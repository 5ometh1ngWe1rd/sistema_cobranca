"use client";

import { useCallback, useState, type MouseEvent } from "react";
import FormDataConverter from "@/lib/utils/form-data-extended.utils";
import { updateTask } from "@/lib/actions/task";
import Button from "@/ui/button";
import { useDictionary } from "@/hooks";
import { Translation } from "@/dictionary/translations/translation.types";
import { UserIcon } from "@/ui/icon";

type TaskAssignButtonProps = {
  orgTaskId: string;
  userId: string;
  canAssign: boolean;
};

export default function TaskAssignButton({ orgTaskId, userId, canAssign }: TaskAssignButtonProps) {
  const { dictionary } = useDictionary();
  const [pending, setPending] = useState(false);

  const handleOnClick = useCallback(
    async (event: MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      if (!canAssign) return;
      try {
        setPending(true);
        const formData = FormDataConverter.fromRecord({ taskId: orgTaskId, operatorId: userId });
        const state = await updateTask(null, formData);
        if (state?.error) return alert(dictionary.translate(state.error as keyof Translation));
        if (state?.success) return window.location.reload();
      } catch (error) {
        alert(error);
      } finally {
        setPending(false);
      }
    },
    [canAssign, dictionary, orgTaskId, userId]
  );

  if (!canAssign) return null;

  return (
    <Button
      variant="ghost"
      onClick={handleOnClick}
      animate={pending}
      className="aspect-square flex-row gap-sm rounded-full p-1"
      aria-label={dictionary.translate("assign")}
    >
      <UserIcon />
    </Button>
  );
}
