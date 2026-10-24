import cn from "@/lib/tailwind/cn";
import { FieldsetRootProps } from "./fieldset.types";

export default function Root(props: FieldsetRootProps) {
  return (
    <fieldset className={cn(["flex flex-col gap-xxs", props.className])}>{props.children}</fieldset>
  );
}
