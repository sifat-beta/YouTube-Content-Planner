
export default function SettingsPage() {
  return (
    <main className="space-y-4">
      <h2 className="text-xl font-semibold">Settings</h2>
      <div className="rounded-2xl border p-4">
        <div className="font-medium">Integrations</div>
        <ul className="list-disc ml-6 text-sm mt-2">
          <li>Connect Google (YouTube + Sheets)</li>
          <li>Connect Notion</li>
        </ul>
      </div>
    </main>
  );
}
