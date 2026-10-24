import { FilterSelectLabelProps } from "./types";

import * as Fieldset from "@/ui/fieldset";

export default function Label(props: FilterSelectLabelProps) {
  return <Fieldset.Label {...props} />;
}
