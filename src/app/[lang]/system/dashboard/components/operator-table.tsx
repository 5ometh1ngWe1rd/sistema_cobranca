import type { User } from "@prisma/client";

type OperatorTableProps = {
  operators: Pick<User, "id" | "name" | "email" | "imageUrl" | "updatedAt">[];
};

export default function OperatorTable({ operators }: OperatorTableProps) {
  return (
    <section className="overflow-hidden rounded-xl border border-neutral bg-background shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-neutral bg-neutral-background font-semibold text-muted-foreground">
              <th className="px-4 py-3">Operador</th>
              <th className="px-4 py-3">E-mail</th>
              <th className="px-4 py-3">Última atualização</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral">
            {operators.length === 0 && (
              <tr>
                <td colSpan={3} className="px-4 py-6 text-center text-muted-foreground">
                  Nenhum operador cadastrado.
                </td>
              </tr>
            )}
            {operators.map((operator) => (
              <tr key={operator.id}>
                <td className="px-4 py-3 font-semibold text-foreground">{operator.name}</td>
                <td className="px-4 py-3 text-secondary-foreground">{operator.email}</td>
                <td className="px-4 py-3 text-secondary-foreground">
                  {operator.updatedAt.toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
