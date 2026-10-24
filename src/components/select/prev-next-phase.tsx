"use client";

import IconButton from "@/ui/icon-button/icon-button";
import QUERY from "@/lib/constants/url-keys";
import useQuery from "@/hooks/use-query";

import { ChevronLeftIcon, ChevronRightIcon } from "@/ui/icon";
import { PhaseWithIdName } from "./phase";
import { useDictionary } from "@/hooks";
import { useCallback } from "react";

export const CURRENT_PHASE_ID_KEY = "phaseId";

export type PhaseSelectProps = { phases: PhaseWithIdName[] };

export function PrevNextPhase({ phases }: PhaseSelectProps) {
  const { dictionary } = useDictionary();
  const { queries, setQueries } = useQuery();

  const currentPhaseId = queries.get(QUERY.KEY.PHASE_ID);
  const currentPhase = phases.find((phase) => phase.id === currentPhaseId) ?? phases.at(0);

  const handleOnClickNextPhase = useCallback(() => {
    const currentIndex = phases.findIndex(({ id }) => id === currentPhase?.id);
    const nextIndex = currentIndex + 1;
    const nextPhaseId = (phases.find((_, idx) => idx === nextIndex) ?? phases.at(0))?.id;

    if (!nextPhaseId) return;
    setQueries([{ key: QUERY.KEY.PHASE_ID, value: nextPhaseId }]);
  }, [currentPhase, phases, setQueries]);

  const handleOnClickPreviousPhase = useCallback(() => {
    const currentIndex = phases.findIndex(({ id }) => id === currentPhase?.id);
    const previousIndex = currentIndex - 1;
    const previousPhaseId = (phases.find((_, idx) => idx === previousIndex) ?? phases.at(phases.length - 1))?.id;

    if (!previousPhaseId) return;
    setQueries([{ key: QUERY.KEY.PHASE_ID, value: previousPhaseId }]);
  }, [currentPhase, phases, setQueries]);

  return (
    <div className="flex h-[2.813rem] gap-x-[1.25rem] rounded-full bg-neutral-background p-xxs shadow-inner">
      <IconButton
        onClick={handleOnClickPreviousPhase}
        aria-label={dictionary.translate("previousPhase")}
        className="px-[1.25rem]"
      >
        <ChevronLeftIcon />
      </IconButton>
      <h3 className="w-[27rem] text-center">{currentPhase?.name}</h3>
      <IconButton
        onClick={handleOnClickNextPhase}
        aria-label={dictionary.translate("nextPhase")}
        className="px-[1.25rem]"
      >
        <ChevronRightIcon />
      </IconButton>
    </div>
  );
}
