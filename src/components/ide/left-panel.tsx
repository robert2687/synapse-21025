"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { FileCode, GitBranch, ToyBrick, Search } from 'lucide-react';
import { FileExplorer } from './file-explorer';
import { SourceControl } from './source-control';
import { AgentTasks } from './agent-tasks';

type Panel = 'explorer' | 'source' | 'agents' | 'search';

export function LeftPanel() {
  const [activePanel, setActivePanel] = useState<Panel>('explorer');

  const panels = {
    explorer: { icon: FileCode, label: 'Explorer', component: <FileExplorer /> },
    source: { icon: GitBranch, label: 'Source Control', component: <SourceControl /> },
    agents: { icon: ToyBrick, label: 'Agent Tasks', component: <AgentTasks /> },
    search: { icon: Search, label: 'Search', component: <div className="p-4 text-sm">Search functionality coming soon.</div> },
  };

  const renderPanel = () => {
    return panels[activePanel]?.component || null;
  };

  return (
    <TooltipProvider>
      <div className="flex h-full">
        <div className="flex flex-col items-center gap-4 bg-card p-2 border-r">
          {Object.entries(panels).map(([key, { icon: Icon, label }]) => (
            <Tooltip key={key}>
              <TooltipTrigger asChild>
                <Button
                  variant={activePanel === key ? 'secondary' : 'ghost'}
                  size="icon"
                  className="h-10 w-10"
                  onClick={() => setActivePanel(key as Panel)}
                >
                  <Icon className="h-5 w-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p>{label}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
        <div className="flex-1 bg-card/80 flex flex-col overflow-hidden">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold">{panels[activePanel]?.label}</h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            {renderPanel()}
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}
