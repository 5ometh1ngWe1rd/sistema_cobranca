"use client";

import cn from "@/lib/tailwind/cn";

import { Role } from "@prisma/client";
import { URL_KEYS } from "@/lib/constants/url-keys";
import { usePathname } from "next/navigation";
import { useDictionary } from "@/hooks";

import * as Filter from "@/ui/filter";
import * as React from "react";

export default function FilterRole() {
  const { dictionary } = useDictionary();
  const pathname = usePathname();
  const isUserRoute = pathname.includes("users");

  return (
    <Filter.Root className="relative">
      <Filter.Trigger className={cn([!isUserRoute && "hidden"])} />
      <Filter.Content
        title={dictionary.translate("filterRoles")}
        description={dictionary.translate("filterTheRolesToMakeYourSearchEasier")}
      >
        <Filter.Select.Root searchParamKey={URL_KEYS.QUERY.ROLE_TYPE}>
          <Filter.Select.OptionsGroup placeholder={dictionary.translate("role")}>
            <Filter.Select.DefaultOption>{dictionary.translate("allRoleTypes")}</Filter.Select.DefaultOption>
            {Object.values(Role).map((roleType) => (
              <Filter.Select.Option key={roleType} value={roleType}>
                {dictionary.translate(roleType)}
              </Filter.Select.Option>
            ))}
          </Filter.Select.OptionsGroup>
        </Filter.Select.Root>
      </Filter.Content>
    </Filter.Root>
  );
}
