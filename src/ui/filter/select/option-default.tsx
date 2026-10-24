import cn from "@/lib/tailwind/cn";

import { FilterSelectDefaultOptionProps } from "./types";
import { FilterSelectContext } from "./root";
import { useContext } from "react";

import * as Select from "@/ui/select";

export default function DefaultOption({ className, ref, ...props }: FilterSelectDefaultOptionProps) {
  const { defaultValue } = useContext(FilterSelectContext);

  return <Select.Item {...props} ref={ref} className={cn(["text-md", className])} value={defaultValue ?? "empty"} />;
}
