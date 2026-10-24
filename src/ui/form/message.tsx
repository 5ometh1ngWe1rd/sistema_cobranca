"use client";

import { useCallback, useContext, useRef } from "react";
import { FormMessageProps } from "./types";
import { FormContext } from "./root";
import cn from "@/lib/tailwind/cn";
import { Form } from "radix-ui";

export default function Message({ className, ...props }: FormMessageProps) {
  const { fieldError: fieldError } = useContext(FormContext);
  const messageRef = useRef<HTMLSpanElement>(null);

  const getParentName = useCallback(() => {
    if (!messageRef.current) return;

    const parent = messageRef.current.parentElement;
    if (!parent) return;

    return parent.getAttribute("data-name");
  }, [messageRef]);

  const messageName = getParentName() ?? props.name ?? "";
  const errorMessage = fieldError[messageName]?.at(0);

  return (
    <Form.Message
      ref={messageRef}
      className={cn(["hidden gap-xxs text-sm text-danger", errorMessage && "!flex", className])}
      {...props}
    >
      {errorMessage}
    </Form.Message>
  );
}
