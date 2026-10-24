"use client";

import IconButton from "@/ui/icon-button/icon-button";
import StringUtils from "@/lib/utils/strings.utils";
import Fallback from "@/ui/avatar/avatar.fallback";
import Image from "@/ui/avatar/avatar.image";
import Root from "@/ui/avatar/avatar.root";
import cn from "@/lib/tailwind/cn";

import { useDictionary } from "@/hooks";
import { useState } from "react";

import * as Popover from "@/components/popover";

export default function Profiles(props: {
  //Profiles its a generic component to pass the props and show any kind of profile
  userName: string;
  userId: string;
  orgId: string;
  email: string;
  srcProfileImage: string | null;
  className?: string;
}) {
  const { dictionary } = useDictionary();
  const [profile, setProfile] = useState({ userName: props.userName, email: props.email });

  return (
    <Popover.Profile
      userName={profile.userName}
      userId={props.userId}
      orgId={props.orgId}
      email={profile.email}
      onProfileUpdated={setProfile}
    >
      <IconButton
        variant="ghost"
        aria-label={profile.userName}
        className={cn(["aspect-square h-[3.125rem] items-center border border-light p-0", props.className])}
      >
        <Root className="size-full">
          <Fallback delayMs={600}>{StringUtils.getInitialsFromName(profile.userName)}</Fallback>
          <Image
            src={props.srcProfileImage ?? undefined}
            alt={dictionary.translate("profile")}
            height={"50"}
            width={"50"}
          />
        </Root>
      </IconButton>
    </Popover.Profile>
  );
}
