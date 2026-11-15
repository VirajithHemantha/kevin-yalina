import { Orn } from "./Ornaments";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** Month view with the wedding day marked by a heart. `date` is an ISO string (e.g. 2027-03-20T09:00:00+05:30). */
export default function WeddingCalendar({ date }: { date: string }) {
  // Read Y-M-D straight from the string so the day never shifts with the viewer's timezone
  const [y, m, d] = date.slice(0, 10).split("-").map(Number);
  const firstWeekday = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();

  const cells: (number | null)[] = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="cal reveal" aria-label={`${MONTHS[m - 1]} ${y}, wedding on the ${d}th`}>
      <Orn name="branch" className="cal-branch-tl" sizes="90px" />
      <Orn name="floralBlue" className="cal-flower" sizes="110px" />
      <Orn name="branch" className="cal-branch-br" sizes="80px" />

      <h3 className="cal-month script">{MONTHS[m - 1]}</h3>

      <div className="cal-body">
        <span className="cal-year" aria-hidden="true">{y}</span>
        <div className="cal-grid" role="grid">
          {WEEKDAYS.map((w) => (
            <span key={w} className="cal-wd" role="columnheader">
              {w}
            </span>
          ))}
          {cells.map((n, i) =>
            n === null ? (
              <span key={`e${i}`} />
            ) : n === d ? (
              <span key={n} className="cal-day is-wedding" role="gridcell" aria-current="date">
                <svg viewBox="0 0 24 22" aria-hidden="true">
                  <path d="M12 21.5S1 14.6 1 7.2A5.9 5.9 0 0 1 12 4.3a5.9 5.9 0 0 1 11 2.9C23 14.6 12 21.5 12 21.5Z" />
                </svg>
                <b>{n}</b>
              </span>
            ) : (
              <span key={n} className="cal-day" role="gridcell">
                {n}
              </span>
            )
          )}
        </div>
      </div>
    </div>
  );
}
