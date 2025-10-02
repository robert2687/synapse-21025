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
import { FileProvider } from "@/contexts/FileContext";
import { TerminalPanel } from "./terminal-panel";

export function AgenticIDE() {
  return (
    <FileProvider>
      <div className="flex flex-col h-screen bg-background text-foreground font-body antialiased">
        <Header />
        <ResizablePanelGroup direction="vertical" className="flex-1 border-t border-border overflow-hidden">
          <ResizablePanel>
            <ResizablePanelGroup direction="horizontal">
              <ResizablePanel defaultSize={20} minSize={15} maxSize={25}>
                <LeftPanel />
              </ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel minSize={30}>
                  <EditorPanel />
              </ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize={30} minSize={25} maxSize={40}>
                  <RightPanel />
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={25} minSize={20} maxSize={40}>
            <TerminalPanel />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </FileProvider>
  );
}
