"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type DashboardCalendarProps = {
  language: string;
  today: Date;
  selectedDate: Date;
};

export default function DashboardCalendar({ language, today, selectedDate }: DashboardCalendarProps) {
  const english = language === "enUs";
  const locale = english ? "en-US" : "pt-BR";
  const year = today.getUTCFullYear();
  const month = today.getUTCMonth();
  const todayDay = today.getUTCDate();
  const selectedDay = selectedDate.getUTCDate();
  const firstWeekday = new Date(Date.UTC(year, month, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const weekdays = english
    ? ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
    : ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
  const leadingDays = english ? firstWeekday : (firstWeekday + 6) % 7;
  const monthLabel = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(today);
  const pathname = usePathname();

  return (
    <section
      aria-labelledby="dashboard-calendar-title"
      className="rounded-2xl border border-neutral bg-background p-5 shadow-sm sm:p-6"
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 id="dashboard-calendar-title" className="text-lg font-semibold text-foreground">
            {english ? "Calendar" : "Calendário"}
          </h2>
          <p className="mt-1 text-sm capitalize text-muted-foreground">{monthLabel}</p>
        </div>
        <span className="rounded-full bg-info-background px-3 py-1 text-xs font-semibold text-info-foreground">
          {english ? "Today" : "Hoje"}
        </span>
      </div>

      <div className="grid grid-cols-7 gap-y-2 text-center" aria-label={monthLabel}>
        {weekdays.map((weekday) => (
          <span key={weekday} aria-hidden="true" className="pb-2 text-xs font-medium text-muted-foreground">
            {weekday}
          </span>
        ))}
        {Array.from({ length: leadingDays }, (_, index) => (
          <span key={`empty-${index}`} aria-hidden="true" />
        ))}
        {Array.from({ length: daysInMonth }, (_, index) => {
          const date = index + 1;
          const isToday = date === todayDay;
          const isSelected =
            date === selectedDay && selectedDate.getUTCMonth() === month && selectedDate.getUTCFullYear() === year;
          const dateParam = `${year}-${String(month + 1).padStart(2, "0")}-${String(date).padStart(2, "0")}`;

          return (
            <Link
              key={date}
              href={`${pathname}?date=${dateParam}`}
              aria-current={isToday ? "date" : undefined}
              aria-label={`${date} ${monthLabel}${
                isToday ? `, ${english ? "today" : "hoje"}` : ""
              }${isSelected ? `, ${english ? "selected" : "selecionado"}` : ""}`}
              className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm transition-colors ${
                isToday
                  ? "bg-primary font-semibold text-primary-foreground shadow-sm"
                  : isSelected
                    ? "bg-info-background font-semibold text-info-foreground ring-2 ring-primary"
                    : "text-foreground hover:bg-neutral-background"
              } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`}
            >
              {date}
            </Link>
          );
        })}
      </div>
    </section>
  );
}
