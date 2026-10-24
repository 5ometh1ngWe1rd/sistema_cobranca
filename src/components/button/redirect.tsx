"use client";
import Button, { ButtonProps } from "@/ui/button";
import { redirect } from "next/navigation";

type ButtonRedirectProps = { to: string; } & Omit<ButtonProps, "onClick">;

export default function Redirect(props: ButtonRedirectProps) {
  return <Button {...props} onClick={() => redirect(props.to)}/>;
}
