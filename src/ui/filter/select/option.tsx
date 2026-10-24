import { FilterSelectOptionProps } from "./types";

import * as Select from "@/ui/select";

export default function Option({ ref, ...props }: FilterSelectOptionProps) {
  return <Select.Item {...props} ref={ref} value={props.value} />;
}
