"use client";

import ScrollArea from "../scroll-area/scroll-area";
import React, { useContext } from "react";
import Button from "@/ui/button";

import { FilterContentProps } from "./filter.types";
import { useDictionary } from "@/hooks";
import { FilterContext } from "./root";

import * as Dialog from "@/ui/dialog";

export default function Content({ children, ...props }: FilterContentProps) {
  const { unsavedQueries, resetQueries, confirmQueries } = useContext(FilterContext);
  const { dictionary } = useDictionary();

  const values = unsavedQueries.map(({ value }) => value);
  const nullValues = values.filter((value) => value === null);
  const isNotFiltered = values.length > 0 && nullValues.length === values.length;

  return (
    <Dialog.Content>
      <Dialog.Title>{props.title}</Dialog.Title>
      <Dialog.Body className="!p-0">
        <ScrollArea>
          <div className="flex flex-col gap-xs p-sm">
            <Dialog.Description>{props.description}</Dialog.Description>
            {children}
          </div>
        </ScrollArea>
      </Dialog.Body>
      <Dialog.Footer className="justify-end">
        <Dialog.Close>
          <Button disabled={isNotFiltered} onClick={resetQueries} variant="ghost">
            {dictionary.translate("reset")}
          </Button>
        </Dialog.Close>
        <Dialog.Close>
          <Button onClick={confirmQueries}>{dictionary.translate("confirm")}</Button>
        </Dialog.Close>
      </Dialog.Footer>
    </Dialog.Content>
  );
}
