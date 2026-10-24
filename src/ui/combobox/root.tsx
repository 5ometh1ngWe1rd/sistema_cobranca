"use client";

import React, { ChangeEvent, createContext, useCallback, useEffect, useRef, useState } from "react";
import { ComboboxContextProps, ComboboxOptionProps, ComboboxRootProps } from "./types";
import { DataTestId } from "@/types/data-test.types";
import { SearchIcon } from "../icon";
import * as Input from "@/ui/input";
import * as List from "@/ui/list";

const ARROW_DOWN_KEY = "ArrowDown";
const ARROW_UP_KEY = "ArrowUp";

const DEBOUNCE_TIMEOUT_MS = 700;
const LIST_ID = "comboboxlistitems";

export const ComboboxContext = createContext<ComboboxContextProps>({
  activedOptionId: undefined,
  setActivedOptionId: () => {},
});

export default function Root({
  onSearch,
  onChangeOptionActived,
  globalKeyboardNavigation,
  ...props
}: ComboboxRootProps) {
  const comboboxOptions = React.Children.toArray(props.children).filter((child) =>
    React.isValidElement<ComboboxOptionProps>(child)
  );
  const firstComboboxOption = comboboxOptions[0];

  const [searchValue, setSearchValue] = useState<string | undefined>(undefined);
  const [idOptionActived, setIdOptionActived] = useState<undefined | string>(firstComboboxOption?.props.id);

  const inputRef = useRef<HTMLInputElement>(null);

  const updateIdOptionActived = useCallback(
    (newIdOptionActived?: string) => {
      if (onChangeOptionActived) onChangeOptionActived(newIdOptionActived);
      setIdOptionActived(newIdOptionActived);

      if (!newIdOptionActived) return;

      const optionActivedElement = document.getElementById(newIdOptionActived);
      optionActivedElement?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    },
    [onChangeOptionActived]
  );

  useEffect(() => {
    if (!onSearch) return;
    const timeoutId = setTimeout(() => onSearch(searchValue), DEBOUNCE_TIMEOUT_MS);
    return () => clearTimeout(timeoutId);
  }, [searchValue, onSearch]);

  const handleOnChangeSearchValue = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const searchValue = e.target.value;

    if (searchValue === "") return setSearchValue(undefined);
    setSearchValue(searchValue);
  }, []);

  const handleOnKeyDown = useCallback(
    (key: string) => {
      if (!firstComboboxOption) return;

      const indexOptionActived = comboboxOptions.findIndex((option) => option.props.id === idOptionActived);
      if (indexOptionActived === -1) return updateIdOptionActived(undefined);

      const indexOptionBeforeActived = indexOptionActived - 1;
      const indexOptionAfterActived = indexOptionActived + 1;

      if (key === ARROW_DOWN_KEY) {
        const nextActivedOption = comboboxOptions[indexOptionAfterActived];

        if (!nextActivedOption) return updateIdOptionActived(comboboxOptions[0].props.id);
        return updateIdOptionActived(nextActivedOption.props.id);
      }
      if (key === ARROW_UP_KEY) {
        const nextActivedOption = comboboxOptions[indexOptionBeforeActived];

        if (!nextActivedOption) return updateIdOptionActived(comboboxOptions[0].props.id);
        return updateIdOptionActived(nextActivedOption.props.id);
      }
    },
    [comboboxOptions, idOptionActived, firstComboboxOption, updateIdOptionActived]
  );

  const handleOnDocumentKeyDown = useCallback((ev: KeyboardEvent) => handleOnKeyDown(ev.key), [handleOnKeyDown]);

  useEffect(() => {
    if (!globalKeyboardNavigation) return;
    document.addEventListener("keydown", handleOnDocumentKeyDown);
    return () => document.removeEventListener("keydown", handleOnDocumentKeyDown);
  }, [handleOnDocumentKeyDown, globalKeyboardNavigation]);

  return (
    <ComboboxContext.Provider
      value={{
        activedOptionId: idOptionActived,
        setActivedOptionId: updateIdOptionActived,
      }}
    >
      <div className="flex w-full flex-col gap-xs" data-test={DataTestId.COMBOBOX}>
        <Input.Root
          className="rounded-sm"
          ref={inputRef}
          onKeyDown={(ev) => handleOnKeyDown(ev.key)}
          placeholder={props.placeholder}
          aria-controls={LIST_ID}
          aria-autocomplete="list"
          data-active-option={firstComboboxOption?.props.id}
          aria-activedescendant=""
          value={searchValue ?? ""}
          onChange={handleOnChangeSearchValue}
        >
          <Input.Input />
          <Input.IconSection>
            <SearchIcon />
          </Input.IconSection>
        </Input.Root>

        <List.Root
          id={LIST_ID}
          role="listbox"
          aria-label={props["aria-label"]}
          data-test={DataTestId.COMBOBOX_MENU}
          className="gap-xs"
        >
          {comboboxOptions}
        </List.Root>
      </div>
    </ComboboxContext.Provider>
  );
}
