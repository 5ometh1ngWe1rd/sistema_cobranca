"use client";

import Button from "@/ui/button";

import { usePathname } from "next/navigation";
import { ButtonProps } from "@/ui/button";
import { useDictionary } from "@/hooks";
import { PlusIcon } from "@/ui/icon";

export default function AddTeam({ variant, ...props }: ButtonProps) {
  const { dictionary } = useDictionary();
  const pathname = usePathname();
  const isSectorRoute = pathname.includes("/sectors");

  return (
    <Button
      ref={props.ref}
      {...props}
      variant={variant ?? "primary"}
      aria-label={isSectorRoute ? "Add Sector" : "Add User"}
    >
      <PlusIcon />
      {dictionary.translate(isSectorRoute ? "sector" : "user")}
    </Button>
  );
}
