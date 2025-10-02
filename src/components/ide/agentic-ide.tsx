"use client";

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { Header } from '@/components/ide/header';
import { LeftPanel } from '@/components/ide/left-panel';
import { EditorPanel } from '@/components/ide/editor-panel';
import { RightPanel } from '@/components/ide/right-panel';

export function AgenticIDE() {
  return (
    <div className="flex flex-col h-screen bg-background text-foreground font-body antialiased">
      <Header />
      <ResizablePanelGroup direction="horizontal" className="flex flex-1 border-t border-border overflow-hidden">
        <ResizablePanel defaultSize={25} minSize={15}>
          <LeftPanel />
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={45} minSize={25}>
            <EditorPanel />
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={30} minSize={20}>
            <RightPanel />
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
