
import { Calendar } from "@pkg/ui/src/calendar/Calendar";

export default function CalendarPage() {
  return (
    <main className="space-y-4">
      <h2 className="text-xl font-semibold">Publishing Calendar</h2>
      <Calendar>
        <div className="text-sm">Drag ideas here (stub)</div>
      </Calendar>
    </main>
  );
}
