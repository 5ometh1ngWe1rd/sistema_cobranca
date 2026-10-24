"use client";

import IconButton from "@/ui/icon-button/icon-button";

import { useRouter } from "next/navigation";
import { ArrowLeftIcon } from "@/ui/icon";
import { useCallback } from "react";

export default function Back() {
  const router = useRouter();

  const handleOnClickButton = useCallback(() => router.back(), [router]);

  return (
    <IconButton
      onClick={handleOnClickButton}
      aria-label="Go back"
      variant="primary"
      className="flex h-[2.2rem] w-[2.2rem] items-center justify-center rounded-full"
    >
      <ArrowLeftIcon />
    </IconButton>
  );
}
