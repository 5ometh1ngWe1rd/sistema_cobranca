import cn from "@/lib/tailwind/cn";
import Item from "../list/list-item";
import { ComboboxOptionProps } from "./types";
import { useCallback, useContext } from "react";
import { ComboboxContext } from "./root";
import { DataTestId } from "@/types/data-test.types";

const DEFAULT_RING_COLOR = "ring-primary";

export default function Option({ id, ...props }: ComboboxOptionProps) {
  const { activedOptionId, setActivedOptionId } = useContext(ComboboxContext);

  const handleOnMouseEnter = useCallback(() => {
    setActivedOptionId(id);
  }, [id, setActivedOptionId]);

  return (
    <Item
      data-test={DataTestId.COMBOBOX_OPTION}
      id={id}
      role="option"
      onMouseEnter={handleOnMouseEnter}
      className={cn([
        `${props.ringColor ?? DEFAULT_RING_COLOR} ${activedOptionId === id ? "ring-2 ring-inset" : ""}`,
        props.className,
      ])}
    >
      {props.children}
    </Item>
  );
}
