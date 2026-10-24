import { OperatorOrganizationLogo } from "@/components/operator-organization-logo";
import * as Button from "@/components/button";

type OperatorHeaderProps = {
  completedCount: number;
  organization: {
    name: string;
    imageUrl: string | null | undefined;
  };
  profile: {
    userName: string;
    userId: string;
    orgId: string;
    email: string;
    srcProfileImage: string | null;
  };
};

export default function OperatorHeader({ completedCount, profile, organization }: OperatorHeaderProps) {
  return (
    <header className="flex h-[4.5rem] shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <OperatorOrganizationLogo name={organization.name} imageUrl={organization.imageUrl} />
        <span aria-hidden="true" className="hidden h-8 border-l border-slate-200 sm:block" />
        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold text-slate-900 sm:text-lg">Painel do Operador</h1>
          <p className="hidden truncate text-sm text-slate-500 sm:block">Selecione sua próxima ordem de serviço</p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <div className="hidden items-center gap-2 rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm font-semibold text-green-800 sm:flex">
          <span aria-hidden="true">✓</span>
          Peças hoje: {completedCount}
        </div>
        <Button.Profiles {...profile} />
      </div>
    </header>
  );
}
