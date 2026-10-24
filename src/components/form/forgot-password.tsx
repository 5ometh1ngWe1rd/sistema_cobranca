"use client";
import { useDictionary } from "@/hooks";

export function ForgotPassword() {
  const { dictionary } = useDictionary();
  return (
    <div className="flex justify-end">
      <a href={"/"} className="w-fit text-sm underline text-primary-foreground hover:text-primary-foreground/70">
        {dictionary.translate("forgotPassword")}
      </a>
    </div>
  );
}
