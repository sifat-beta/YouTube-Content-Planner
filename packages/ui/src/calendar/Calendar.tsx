
import React from 'react';

export function Calendar({ children }: { children?: React.ReactNode }) {
  return (
    <div className="rounded-2xl border p-4">
      <div className="text-sm opacity-70 mb-2">Calendar (stub)</div>
      {children}
    </div>
  );
}
