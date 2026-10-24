"use client";

import { useFormStatus } from "react-dom";
import { FormStatusProps } from "./types";
import { useEffect } from "react";

export default function PendingStatus({ onPendingChange }: FormStatusProps) {
  const { pending } = useFormStatus();

  useEffect(() => onPendingChange(pending), [pending, onPendingChange]);

  return undefined;
}
