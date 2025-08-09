
export default function IdeaDetailPage() {
  return (
    <main className="grid md:grid-cols-3 gap-6">
      <aside className="rounded-2xl border p-4 space-y-3">
        <div><b>Meta</b></div>
        <div className="text-sm opacity-75">Tags, dates, assignee…</div>
      </aside>
      <section className="md:col-span-2 rounded-2xl border p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Script Editor</h2>
          <button className="rounded-xl border px-3 py-2 text-sm">Draft with AI</button>
        </div>
        <textarea className="w-full h-[50vh] border rounded-xl p-3" placeholder="Markdown content…"></textarea>
      </section>
    </main>
  );
}
