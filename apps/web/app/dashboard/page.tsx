
export default function DashboardPage() {
  return (
    <main className="grid gap-4 md:grid-cols-3">
      <div className="rounded-2xl border p-4">Ideas in pipeline: <b>—</b></div>
      <div className="rounded-2xl border p-4">Next publish: <b>—</b></div>
      <div className="rounded-2xl border p-4">Recent performance: <b>—</b></div>
    </main>
  );
}
