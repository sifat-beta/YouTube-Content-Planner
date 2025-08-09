
import React from 'react';
import "./globals.css";

export const metadata = { title: "YouTube Planner", description: "Plan, script, and schedule YouTube videos." };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-50 text-neutral-900">
        <div className="max-w-6xl mx-auto p-6">
          <header className="mb-6 flex items-center justify-between">
            <h1 className="text-xl font-semibold">YouTube Planner</h1>
            <nav className="text-sm space-x-4">
              <a href="/dashboard">Dashboard</a>
              <a href="/ideas">Ideas</a>
              <a href="/calendar">Calendar</a>
              <a href="/settings">Settings</a>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
