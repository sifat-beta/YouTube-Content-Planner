
import React from 'react';

export type IdeaCard = {
  id: string;
  title: string;
  status: string;
  priority?: number;
  tags?: string[];
};

type Column = { key: string; title: string };

export function KanbanBoard({
  columns,
  items
}: {
  columns: Column[];
  items: IdeaCard[];
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {columns.map(col => (
        <div key={col.key} className="rounded-2xl border p-3">
          <h3 className="font-semibold mb-2">{col.title}</h3>
          <div className="space-y-2">
            {items.filter(i => i.status === col.key).map(i => (
              <div key={i.id} className="rounded-xl border p-3 bg-white/50">
                <div className="text-sm font-medium">{i.title}</div>
                {i.tags?.length ? (
                  <div className="mt-1 flex flex-wrap gap-1">
                    {i.tags.map(t => (
                      <span key={t} className="text-xs border rounded px-1">{t}</span>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
