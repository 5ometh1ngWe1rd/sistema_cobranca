import { getServerAuthSession } from "@/lib/auth/options";

import * as Button from "@/components/button";

export default async function DashboardHeaderActions() {
  const session = await getServerAuthSession();
  const buttonClassName =
    "h-10 w-10 border border-neutral bg-background text-foreground hover:bg-neutral-background focus:ring-primary";

  return (
    <div className="flex items-center gap-2">
      <Button.Chat className={buttonClassName} />
      <Button.Theme className={buttonClassName} />
      <Button.Profiles
        userName={session.user.name}
        userId={session.user.id}
        orgId={session.currentOrgId}
        email={session.user.email}
        srcProfileImage={session.user.image}
        className={buttonClassName}
      />
    </div>
  );
}
