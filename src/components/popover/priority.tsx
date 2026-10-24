"use client";

import Separator from "@/ui/separator/separator";
import Button from "@/ui/button";

import { setPriorityOrgAction, setPriorityOrgSubAction, setProductionOrderPriority } from "@/lib/actions/priority";
import { priorityColor } from "../combobox/descriptive-combobox/types";
import { setPriorityOrgTask } from "@/lib/actions/priority";
import { Priority as PriorityType } from "@prisma/client";
import { ActionState } from "@/types/commom.types";
import { useCallback, useContext } from "react";
import { AlertContext } from "@/context/alert";
import { useDictionary } from "@/hooks";
import { FlagIcon } from "@/ui/icon";
import { ReactNode } from "react";

import * as Popover from "@/ui/popover";
import * as List from "@/ui/list";
import * as Box from "@/ui/box";

export default function Priority({
  actionId,
  type,
  priority,
  ...props
}: {
  children?: ReactNode;
  actionId: string;
  type?: "action" | "subAction" | "task" | "productionOrder";
  priority?: PriorityType | null;
}) {
  const { dictionary } = useDictionary();
  const { setLoading } = useContext(AlertContext);

  const handleOnClick = useCallback(
    async (priorityType: PriorityType) => {
      try {
        setLoading(true);
        const formData = new FormData();
        formData.append("priority", priorityType);
        console.log("Priority: ", formData);

        const verifyReturn = (state: ActionState) => {
          if (state?.error && typeof state.error === "string") return alert(dictionary.translate(state?.error));
        };

        if (type === "subAction") {
          formData.append("orgSubActionId", actionId);
          const state = await setPriorityOrgSubAction(null, formData);
          return verifyReturn(state);
        }
        if (type === "task") {
          formData.append("taskId", actionId);
          const state = await setPriorityOrgTask(null, formData);
          return verifyReturn(state);
        }
        if (type === "productionOrder") {
          formData.append("productionOrderId", actionId);
          const state = await setProductionOrderPriority(null, formData);
          return verifyReturn(state);
        }
        if (type === "action") {
          formData.append("orgActionId", actionId);
          const state = await setPriorityOrgAction(null, formData);
          return verifyReturn(state);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
        window.location.reload();
      }
    },
    [dictionary, actionId, type, setLoading]
  );

  return (
    <Popover.Root>
      <Popover.Trigger>{props.children}</Popover.Trigger>
      <Popover.Content className="w-[20rem] bg-background px-0 py-sm shadow-lg">
        <Box.Header className="flex-col px-sm text-sm">
          <span>{dictionary.translate("priority")}</span>
        </Box.Header>
        <Separator className="mt-xs" />
        <List.Root className="gap-xxs pt-sm">
          {Object.values(PriorityType).map((priorityType) => (
            <List.Item key={priorityType} className="!p-0">
              <Button
                onClick={() => handleOnClick(priorityType)}
                variant="ghost"
                aria-pressed={priorityType === priority}
                className="h-[2rem] w-full justify-start !rounded-none border-0"
              >
                <FlagIcon className={priorityColor[priorityType]} />
                <span className="font-bold">{dictionary.translate(priorityType)}</span>
              </Button>
            </List.Item>
          ))}
        </List.Root>
      </Popover.Content>
    </Popover.Root>
  );
}
