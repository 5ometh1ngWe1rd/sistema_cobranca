import { Params } from "next/dist/server/request/params";
import { getServerAuthSession } from "@/lib/auth/options";
import { cancelCalendarEvent, createCalendarEvent } from "@/lib/actions/business-management";
import { findBusinessCalendar } from "@/lib/data/business-management.data";
import Url from "@/lib/url/url";
import SupervisorHeader from "../components/supervisor-header";
import {
  formatManagementDateTime,
  getEventStatusLabel,
  getRoleLabel,
} from "@/lib/utils/business-management";
import { EventStatus } from "@prisma/client";

const fieldClass =
  "w-full rounded-md border border-neutral bg-background px-3 py-2 text-sm text-foreground";

export default async function BusinessCalendarPage(props: { params: Promise<Params> }) {
  const url = await Url.create(props);
  const language = await url.getLanguage();
  const english = language === "enUs";
  const session = await getServerAuthSession(language);
  const { events, demands, assignees } = await findBusinessCalendar(session.currentOrgId);

  return (
    <>
      <SupervisorHeader
        title={english ? "Agenda" : "Agenda"}
        subtitle={
          english
            ? "Schedule meetings and commitments, optionally linked to a demand."
            : "Organize reuniões e compromissos, vinculados ou não a uma demanda."
        }
      />
      <main className="flex-grow space-y-6 p-4 sm:p-8">
        <section className="rounded-lg border border-neutral bg-background p-5">
          <h2 className="mb-2 text-lg font-bold text-foreground">
            {english ? "Schedule a commitment" : "Agendar compromisso"}
          </h2>
          <p className="mb-4 text-xs text-muted-foreground">
            {english ? "Times are entered and shown in UTC." : "Os horários devem ser informados em UTC."}
          </p>
          <form action={createCalendarEvent} className="grid gap-4 md:grid-cols-2">
            <input type="hidden" name="lang" value={language} />
            <label className="space-y-1 text-sm font-medium text-foreground">
              {english ? "Title" : "Título"}
              <input className={fieldClass} name="title" required maxLength={256} />
            </label>
            <label className="space-y-1 text-sm font-medium text-foreground">
              {english ? "Owner" : "Responsável"}
              <select className={fieldClass} name="assigneeId" defaultValue="">
                <option value="">{english ? "Unassigned" : "Sem responsável"}</option>
                {assignees.map((assignee) => (
                  <option value={assignee.id} key={assignee.id}>
                    {assignee.name} · {getRoleLabel(assignee.role, language)}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1 text-sm font-medium text-foreground">
              {english ? "Description" : "Descrição"}
              <textarea className={fieldClass} name="description" rows={3} />
            </label>
            <label className="space-y-1 text-sm font-medium text-foreground">
              {english ? "Location or link" : "Local ou link"}
              <input className={fieldClass} name="location" maxLength={256} />
            </label>
            <label className="space-y-1 text-sm font-medium text-foreground">
              {english ? "Start (UTC)" : "Início (UTC)"}
              <input className={fieldClass} name="startsAt" type="datetime-local" required />
            </label>
            <label className="space-y-1 text-sm font-medium text-foreground">
              {english ? "End (UTC)" : "Término (UTC)"}
              <input className={fieldClass} name="endsAt" type="datetime-local" required />
            </label>
            <label className="space-y-1 text-sm font-medium text-foreground">
              {english ? "Related demand" : "Demanda relacionada"}
              <select className={fieldClass} name="demandId" defaultValue="">
                <option value="">{english ? "None" : "Nenhuma"}</option>
                {demands.map((demand) => (
                  <option value={demand.id} key={demand.id}>
                    {demand.title}
                  </option>
                ))}
              </select>
            </label>
            <div className="flex items-end md:col-span-2 md:justify-end">
              <button
                type="submit"
                className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
              >
                {english ? "Schedule" : "Agendar"}
              </button>
            </div>
          </form>
        </section>

        <section className="overflow-hidden rounded-lg border border-neutral bg-background">
          <div className="border-b border-neutral px-5 py-4">
            <h2 className="font-bold text-foreground">
              {english ? "Commitments" : "Compromissos"} ({events.length})
            </h2>
          </div>
          {events.length === 0 ? (
            <p className="p-5 text-sm text-muted-foreground">
              {english ? "No commitments scheduled yet." : "Nenhum compromisso agendado."}
            </p>
          ) : (
            <ul className="divide-y divide-neutral">
              {events.map((event) => (
                <li key={event.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-foreground">{event.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {formatManagementDateTime(event.startsAt, language)}
                      {" – "}
                      {formatManagementDateTime(event.endsAt, language)}
                      {" · "}
                      {event.assignee?.user.name ?? (english ? "Unassigned" : "Sem responsável")}
                    </p>
                    {event.location && <p className="text-sm text-muted-foreground">{event.location}</p>}
                    {event.demand && (
                      <p className="text-xs text-muted-foreground">
                        {english ? "Demand" : "Demanda"}: {event.demand.title}
                      </p>
                    )}
                    {event.description && (
                      <p className="mt-1 whitespace-pre-wrap text-sm text-muted-foreground">
                        {event.description}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-muted-foreground">
                      {getEventStatusLabel(event.status, language)}
                    </span>
                    {event.status === EventStatus.SCHEDULED && (
                      <form action={cancelCalendarEvent}>
                        <input type="hidden" name="lang" value={language} />
                        <input type="hidden" name="eventId" value={event.id} />
                        <button
                          type="submit"
                          className="rounded-md border border-neutral px-3 py-2 text-sm font-semibold text-foreground hover:bg-primary-background"
                        >
                          {english ? "Cancel" : "Cancelar"}
                        </button>
                      </form>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </>
  );
}
