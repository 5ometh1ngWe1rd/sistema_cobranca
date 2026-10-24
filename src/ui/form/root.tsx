"use client";

import { createContext, FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { FormContextProps, FormRootProps } from "./types";
import { FieldError } from "@/lib/validation/schema-validator";
import PendingStatus from "./pending-status";
import { useDictionary } from "@/hooks";
import cn from "@/lib/tailwind/cn";
import { Form } from "radix-ui";

export const FormContext = createContext<FormContextProps>({
  fieldError: {},
  clearFieldError: () => {},
});

function areFormValuesEqual(left: unknown, right: unknown): boolean {
  if (Object.is(left, right)) return true;
  if (left instanceof Date || right instanceof Date) {
    return left instanceof Date && right instanceof Date && left.getTime() === right.getTime();
  }
  if (Array.isArray(left) || Array.isArray(right)) {
    return (
      Array.isArray(left) &&
      Array.isArray(right) &&
      left.length === right.length &&
      left.every((value, index) => areFormValuesEqual(value, right[index]))
    );
  }
  if (typeof left !== "object" || left === null || typeof right !== "object" || right === null) return false;
  if (Object.getPrototypeOf(left) !== Object.getPrototypeOf(right)) return false;

  const leftKeys = Object.keys(left);
  const rightKeys = Object.keys(right);
  return (
    leftKeys.length === rightKeys.length &&
    leftKeys.every(
      (key) =>
        Object.prototype.hasOwnProperty.call(right, key) &&
        areFormValuesEqual(Reflect.get(left, key), Reflect.get(right, key))
    )
  );
}

export default function Root<T>({
  className,
  actionState,
  initialValues,
  children,
  onError,
  id,
  onReset,
  onSubmit,
  onSuccess,
  onUnchanged,
  ...props
}: FormRootProps<T>) {
  const { dictionary } = useDictionary();

  const [values, setValues] = useState<T>(initialValues);
  const [fieldError, setFieldError] = useState<FieldError>({});
  const handledActionState = useRef(actionState);

  const clearFieldError = useCallback((name?: string) => {
    if (!name) return setFieldError({});
    setFieldError((prev) => {
      delete prev[name];
      return prev;
    });
  }, []);

  useEffect(() => {
    if (!actionState) return clearFieldError();
    if (handledActionState.current === actionState) return;

    handledActionState.current = actionState;
    if (actionState.success) {
      if (onSuccess) onSuccess();
      return setValues(initialValues);
    }

    if (actionState.error) {
      if (onError) onError(actionState.error);
      if (typeof actionState.error === "string") return alert(dictionary.translate(actionState.error));
      return setFieldError(actionState.error);
    }
  }, [actionState, onError, dictionary, onSuccess, clearFieldError, initialValues]);

  const handleOnReset = useCallback(
    (ev: FormEvent<HTMLFormElement>) => {
      if (onReset) onReset(ev);
      setValues(initialValues);
      clearFieldError();
    },
    [clearFieldError, initialValues, onReset]
  );

  const handleOnSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      onSubmit?.(event);
      if (event.defaultPrevented || !onUnchanged || !areFormValuesEqual(values, initialValues)) return;

      event.preventDefault();
      onUnchanged();
    },
    [initialValues, onSubmit, onUnchanged, values]
  );

  const handleOnPendingChange = useCallback(
    (isPending: boolean) => {
      const submitButton = document.querySelector<HTMLButtonElement>(`[form=${id}][type=submit]`);
      const resetButton = document.querySelector<HTMLButtonElement>(`[form=${id}][type=reset]`);

      if (!submitButton || !resetButton) return;

      const pendingSubmitClass = [
        "relative",
        "after:content-['']",
        "after:aspect-square",
        "after:h-2",
        "after:rounded-full",
        "after:animate-ping",
        "after:bg-light-foreground",
      ];
      const pendingClassName = "opacity-50";

      submitButton.setAttribute("aria-busy", isPending ? "true" : "false");
      resetButton.setAttribute("aria-busy", isPending ? "true" : "false");
      submitButton.disabled = isPending;
      resetButton.disabled = isPending;

      if (isPending) {
        submitButton.classList.add(...pendingSubmitClass);
        resetButton.classList.add(pendingClassName);
      } else {
        submitButton.classList.remove(...pendingSubmitClass);
        resetButton.classList.remove(pendingClassName);
      }
    },
    [id]
  );

  return (
    <FormContext.Provider value={{ fieldError, clearFieldError }}>
      <Form.Root
        {...props}
        onSubmit={handleOnSubmit}
        onReset={handleOnReset}
        id={id}
        className={cn(["flex w-full flex-col gap-sm", className])}
      >
        {children({ values, setValues })}
        <div>
          <PendingStatus onPendingChange={handleOnPendingChange} />
        </div>
      </Form.Root>
    </FormContext.Provider>
  );
}
