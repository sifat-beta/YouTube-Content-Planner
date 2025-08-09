
import { KanbanBoard, type IdeaCard } from "@pkg/ui/src/kanban/KanbanBoard";

const columns = [
  { key: "BACKLOG", title: "Backlog" },
  { key: "SCRIPTING", title: "Scripting" },
  { key: "EDITING", title: "Editing" },
  { key: "SCHEDULED", title: "Scheduled" }
];

const demo: IdeaCard[] = [
  { id: "1", title: "10 AI Tools I Actually Use", status: "BACKLOG", tags: ["AI","tools"] },
  { id: "2", title: "Notion vs Obsidian (2025)", status: "SCRIPTING", tags: ["comparison"] },
  { id: "3", title: "Editing Faster in Final Cut", status: "EDITING", tags: ["workflow"] }
];

export default function IdeasPage() {
  return (
    <main className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Ideas</h2>
        <button className="rounded-xl border px-3 py-2 text-sm">Add Idea</button>
      </div>
      <KanbanBoard columns={columns} items={demo} />
    </main>
  );
}
