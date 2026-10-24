import Button from "@/ui/button";
import React from "react";

import { FormResetProps } from "./types";
import { useDictionary } from "@/hooks";

export default function Reset({ variant, children, ...props }: FormResetProps) {
  const { dictionary } = useDictionary();

  return (
    <Button {...props} type="reset" variant={variant ?? "ghost"}>
      {children ?? dictionary.translate("cancel")}
    </Button>
  );
}
