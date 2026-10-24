"use client";

import SimpleAvatar from "@/components/avatar/simple-avatar";
import Button from "@/ui/button";

import { CreditCardIcon, SparklesIcon } from "@/ui/icon";
import { useDictionary } from "@/hooks";
import { ReactNode } from "react";

import * as Popover from "@/ui/popover";
import * as List from "@/ui/list";

import Separator from "@/ui/separator/separator";
//Organization Actions: Plans and Payments, and see the OrgProfile
export default function OrganizationPopInfo(props: {
  name: string;
  imageUrl?: string | null;
  side?: "left" | "right";
  children?: ReactNode;
}) {
  const { dictionary } = useDictionary();
  return (
    <Popover.Root>
      <Popover.Trigger>{props.children}</Popover.Trigger>
      <Popover.Content
        className="ml-1 mt-1 w-fit bg-background px-0 py-sm shadow-lg"
        side={props.side ?? "left"}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4">
          <SimpleAvatar alt={props.name} src={props.imageUrl} fallback={props.name} />
          <span className="font-bold">{props.name}</span>
        </div>
        <Separator className="mt-xs" />

        <List.Root className="gap-xxs pt-sm">
          <List.Item className="!p-0">
            <Button
              variant="ghost"
              className="h-[2rem] w-full justify-start !rounded-none border-0"
              aria-label="Update Organization Plan"
            >
              <SparklesIcon />
              <span>{dictionary.translate("upgradePlan")}</span>
            </Button>
          </List.Item>
          <List.Item className="!p-0">
            <Button
              variant="ghost"
              className="h-[2rem] w-full justify-start !rounded-none border-0"
              aria-label="Organization Payments"
            >
              <CreditCardIcon />
              <span>{dictionary.translate("billing")}</span>
            </Button>
          </List.Item>
        </List.Root>
      </Popover.Content>
    </Popover.Root>
  );
}
