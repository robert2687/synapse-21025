"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Bot, MonitorPlay, TerminalSquare } from 'lucide-react';
import { ChatPanel } from './chat-panel';
import { PreviewPanel } from './preview-panel';
import { TerminalPanel } from './terminal-panel';

type Panel = 'chat' | 'preview' | 'terminal';

export function RightPanel() {
  const [activePanel, setActivePanel] = useState<Panel>('chat');

  const panels = {
    chat: { icon: Bot, label: 'AI Chat', component: <ChatPanel /> },
    preview: { icon: MonitorPlay, label: 'Live Preview', component: <PreviewPanel /> },
    terminal: { icon: TerminalSquare, label: 'Terminal', component: <TerminalPanel /> },
  };

  const renderPanel = () => {
    return panels[activePanel]?.component || null;
  };

  return (
    <TooltipProvider>
      <div className="flex h-full">
        <div className="w-[30rem] bg-card/60 flex flex-col">
          <div className="p-2 border-b flex items-center justify-between">
            <h2 className="text-lg font-semibold ml-2">{panels[activePanel]?.label}</h2>
            <div className="flex items-center gap-1">
                {Object.entries(panels).map(([key, { icon: Icon, label }]) => (
                    <Tooltip key={key}>
                    <TooltipTrigger asChild>
                        <Button
                        variant={activePanel === key ? 'secondary' : 'ghost'}
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => setActivePanel(key as Panel)}
                        >
                        <Icon className="h-4 w-4" />
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                        <p>{label}</p>
                    </TooltipContent>
                    </Tooltip>
                ))}
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {renderPanel()}
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}
