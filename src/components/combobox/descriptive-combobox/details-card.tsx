import ProgressBarIndicator from "@/ui/progress/progress-bar-indicator";
import ScrollArea from "@/ui/scroll-area/scroll-area";
import ProgressBar from "@/ui/progress/progress-bar";
import InputFile from "@/ui/input-file";
import cn from "@/lib/tailwind/cn";
import Router from "@/lib/router";
import Button from "@/ui/button";
import Link from "@/ui/link";

import { DescriptiveComboboxDetailsCardProps, DescriptiveComboboxMaturityProgressBar } from "./types";
import { ClipboardListIcon, EllipsisIcon, PaperClipIcon, PlusIcon, UploadIcon, UserIcon } from "@/ui/icon";
import { DescriptiveComboboxContext } from "./provider";
import { ReactNode, useContext } from "react";
import { useDictionary } from "@/hooks";

import * as FormContentDialog from "@/components/form-content-dialog";
import * as Card from "@/ui/card";
import * as Box from "@/ui/box";

export default function DetailsCard(props: DescriptiveComboboxDetailsCardProps) {
  const { activedOption } = useContext(DescriptiveComboboxContext);

  return (
    <Card.Root
      className={cn([
        "flex h-full w-[23.125rem] flex-shrink-0 flex-col gap-xs rounded-sm py-sm ring-2",
        activedOption?.completed ? "ring-success" : "ring-warning",
        !activedOption && "ring-foreground/60",
      ])}
    >
      {props.children}
    </Card.Root>
  );
}

export function DetailsCardHeader(props: { children?: ReactNode }) {
  return <Card.Header className="px-sm">{props.children}</Card.Header>;
}

export function DetailsCardBody(props: { children?: ReactNode }) {
  return (
    <Card.Body>
      <ScrollArea className="px-sm">{props.children}</ScrollArea>
    </Card.Body>
  );
}

export function DetailsCardFooter(props: { children?: ReactNode }) {
  return <Card.Footer className="flex flex-col gap-xs px-sm">{props.children}</Card.Footer>;
}

export function Description() {
  const { dictionary } = useDictionary();
  const { activedOption } = useContext(DescriptiveComboboxContext);
  return (
    <>
      {activedOption && <p>{activedOption.description}</p>}
      {!activedOption && (
        <p className="text-foreground/60">{dictionary.translate("oneSelectedOptionExpectedForDescription")}</p>
      )}
    </>
  );
}

export function Observations(props: { operatorId: string }) {
  const { dictionary, language } = useDictionary();
  const { activedOption } = useContext(DescriptiveComboboxContext);
  if (!activedOption?.id) return null;
  const description = activedOption.description ?? "";

  return (
    <>
      <Box.Content className="my-sm flex-col gap-xs rounded-xs bg-info-background/60 p-xs">
        <Box.Header className="items-center gap-xxs">
          <ClipboardListIcon />
          {dictionary.translate("observations")}
        </Box.Header>
        <Box.Body>
          {description.length < 1 ? (
            <p className="text-foreground/60">{dictionary.translate("noObservationFound")}</p>
          ) : (
            <article
              className="flex flex-col gap-xxs rounded-xxs border border-dark-foreground bg-info-background p-xxs"
              key={activedOption.id}
            >
              <h6 className="text-begin flex justify-between gap-xxs text-sm">
                <div className="flex flex-row gap-xxs">
                  <UserIcon />
                  {activedOption.userName}
                </div>
                <div>
                  <Button variant="ghost" className="" size="icon-sm" aria-label={dictionary.translate("moreOptions")}>
                    <EllipsisIcon />
                  </Button>
                </div>
              </h6>
              <p className="ms-xs flex max-h-20 flex-col gap-xs overflow-y-auto overflow-x-hidden border-s-2 border-primary ps-xs text-sm">
                {description}
              </p>
              <p className="justify-end text-end text-xs">
                {activedOption.updatedAt
                  ? `${activedOption.updatedAt.toLocaleDateString()} ${activedOption.updatedAt.toLocaleTimeString()}`
                  : dictionary.translate("noDateAvailable")}
              </p>
            </article>
          )}
        </Box.Body>
        <Box.Footer className="items-center justify-between">
          <FormContentDialog.AddObservation
            taskId={activedOption.id}
            taskName={activedOption.taskName!}
            userName={activedOption.userName!}
            operatorId={props.operatorId}
          >
            <Button variant="info" size="sm" aria-label={dictionary.translate("add")}>
              {dictionary.translate("add")}
              <PlusIcon />
            </Button>
          </FormContentDialog.AddObservation>

          <Link className="text-sm" href={Router.getTaskObservationsPathname(language, activedOption.id)}>
            {dictionary.translate("seeAll")}
          </Link>
        </Box.Footer>
      </Box.Content>
    </>
  );
}

export function Evidences() {
  const { dictionary, language } = useDictionary();
  const { activedOption } = useContext(DescriptiveComboboxContext);
  if (!activedOption?.evidences) return null;
  const evidences = activedOption?.evidences;
  return (
    <Box.Content className="my-sm flex-col gap-xs rounded-xs bg-info-background/60 p-xs">
      <Box.Header className="items-center gap-xxs">
        <PaperClipIcon /> {dictionary.translate("evidences")}
      </Box.Header>
      <Box.Body>
        {/* {evidences.length < 1 ? ( */}
        { false ? (
          <p className="text-foreground/60">{dictionary.translate("noEvidenceFound")}</p>
        ) : (
          <article className="my-xs flex h-[max-content] gap-xs" key={evidences.at(0)?.id}>
            <div className="flex aspect-square h-[4.438rem] items-center justify-center rounded-xss border border-foreground bg-info-foreground">
              <p className="text-light-foreground">Type</p> {/* Aparecer o typo do arquivo anexado */}
            </div>
            <div className="flex size-full flex-col">
              <p>
                {evidences.length} {dictionary.translate("attachmentFilesUploaded")}
              </p>
              <p className="text-end text-sm">
                Last Upload:
                {evidences.at(0)?.uploadedAt.toLocaleDateString("pt-Br", { dateStyle: "short" })}
              </p>
            </div>
          </article>
        )}
      </Box.Body>
      <div className="flex flex-row items-center justify-between gap-xs">
        <div className="flex flex-col">
          <InputFile accept=".pdf, .png, .jpg, .xlsx" variant="info" size="sm">
            Anexar
            <UploadIcon />
          </InputFile>
        </div>
        <div className="justify-end gap-xxs">
          <Link className="px-xs" href={Router.getTaskEvidencesPathname(language, activedOption.id)}>
            {dictionary.translate("seeAll")}
          </Link>
        </div>
      </div>
    </Box.Content>
  );
}

export function MaturityProgressBar(props: DescriptiveComboboxMaturityProgressBar) {
  const { activedOption: activedOptionProps } = useContext(DescriptiveComboboxContext);

  return (
    <ProgressBar>
      {props.children}
      {activedOptionProps && (
        <ProgressBarIndicator
          className={cn([activedOptionProps.completed ? "bg-success" : "bg-warning"])}
          value={activedOptionProps.maturityRelevance}
        />
      )}
    </ProgressBar>
  );
}
