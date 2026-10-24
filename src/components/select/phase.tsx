"use client";

import { useDictionary } from "@/hooks";
import * as Select from "@/ui/select";
import Menu from "@/ui/select/select-menu";
import { useCallback } from "react";
import { useRouter } from "next/navigation";

export type PhaseWithIdName = {
  id: string;
  name: string;
};

export type PhaseProps = { phaseIdSelected?: string; phases: PhaseWithIdName[] };

export default function Phase(props: PhaseProps) {
  const { dictionary } = useDictionary();
  const router = useRouter();
  const handleOnChangePhaseSelected = useCallback(
    (newPhaseIdSelected: string) => router.push(`/ptBr/system/phases/${newPhaseIdSelected}/actions`),
    [router]
  );

  return (
    <Select.Root value={props.phaseIdSelected} onValueChange={handleOnChangePhaseSelected}>
      <Select.Trigger placeholder={dictionary.translate("oneSelectedPhaseExpected")} />
      <Menu>
        <Select.MenuGroup>
          <Select.Label>{dictionary.translate("phases")}</Select.Label>
          {props.phases.map((phase) => (
            <Select.Item value={phase.id} key={phase.id}>
              {phase.name}
            </Select.Item>
          ))}
        </Select.MenuGroup>
      </Menu>
    </Select.Root>
  );
}
