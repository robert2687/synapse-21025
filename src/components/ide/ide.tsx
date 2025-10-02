"use client";

import { Header } from '@/components/ide/header';
import { LeftPanel } from '@/components/ide/left-panel';
import { EditorPanel } from '@/components/ide/editor-panel';
import { RightPanel } from '@/components/ide/right-panel';

export function IDE() {
  return (
    <div className="flex flex-col h-screen bg-background text-foreground font-body antialiased">
      <Header />
      <div className="flex flex-1 border-t border-border overflow-hidden">
        <LeftPanel />
        <main className="flex-1 flex flex-col min-w-0 border-l border-r border-border">
          <EditorPanel />
        </main>
        <RightPanel />
      </div>
    </div>
  );
}
