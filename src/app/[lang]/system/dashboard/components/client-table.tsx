import type { DashboardClient } from "@/types/dashboard-lists.types";

type ClientTableProps = {
  clients: DashboardClient[];
};

export default function ClientTable({ clients }: ClientTableProps) {
  return (
    <section className="overflow-hidden rounded-xl border border-neutral bg-background shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-neutral bg-neutral-background font-semibold text-muted-foreground">
              <th className="px-4 py-3">Cliente</th>
              <th className="px-4 py-3">CNPJ</th>
              <th className="px-4 py-3">E-mail</th>
              <th className="px-4 py-3">Situação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral">
            {clients.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-muted-foreground">
                  Nenhum cliente cadastrado.
                </td>
              </tr>
            )}
            {clients.map((client) => (
              <tr key={client.id}>
                <td className="px-4 py-3 font-semibold text-foreground">{client.name}</td>
                <td className="px-4 py-3 text-secondary-foreground">{client.cnpj}</td>
                <td className="px-4 py-3 text-secondary-foreground">{client.email ?? "—"}</td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                      client.active
                        ? "bg-success-background text-success-foreground"
                        : "bg-neutral-background text-muted-foreground"
                    }`}
                  >
                    {client.active ? "Ativo" : "Inativo"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
