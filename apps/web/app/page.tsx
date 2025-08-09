
import Link from "next/link";

export default function Home() {
  return (
    <main className="space-y-4">
      <h2 className="text-2xl font-bold">Welcome 👋</h2>
      <p>Capture ideas, draft scripts with AI, generate thumbnail text, and schedule on a calendar.</p>
      <Link className="underline" href="/dashboard">Go to Dashboard →</Link>
    </main>
  );
}
