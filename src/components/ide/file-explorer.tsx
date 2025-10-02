"use client";
import React, { useState } from 'react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronRight, File, Folder, FolderOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

type FileSystemNode = {
  name: string;
  type: 'file' | 'folder';
  children?: FileSystemNode[];
};

const projectStructure: FileSystemNode[] = [
  {
    name: 'src',
    type: 'folder',
    children: [
      {
        name: 'app',
        type: 'folder',
        children: [
          { name: 'globals.css', type: 'file' },
          { name: 'layout.tsx', type: 'file' },
          { name: 'page.tsx', type: 'file' },
        ],
      },
      {
        name: 'components',
        type: 'folder',
        children: [
            { name: 'ide', type: 'folder', children: [
                { name: 'ide.tsx', type: 'file' },
                { name: 'header.tsx', type: 'file' },
            ] },
            { name: 'ui', type: 'folder', children: [
                { name: 'button.tsx', type: 'file' },
                { name: 'card.tsx', type: 'file' },
            ] },
        ],
      },
      { name: 'lib', type: 'folder', children: [{ name: 'utils.ts', type: 'file' }] },
    ],
  },
  { name: 'package.json', type: 'file' },
  { name: 'tailwind.config.ts', type: 'file' },
  { name: 'next.config.ts', type: 'file' },
];

const FileSystemTree: React.FC<{ nodes: FileSystemNode[], level?: number }> = ({ nodes, level = 0 }) => {
  return (
    <div>
      {nodes.map((node) => (
        <div key={node.name} style={{ paddingLeft: `${level * 16}px` }}>
          {node.type === 'folder' ? (
            <FolderNode node={node} level={level + 1} />
          ) : (
            <FileNode node={node} />
          )}
        </div>
      ))}
    </div>
  );
};

const FolderNode: React.FC<{ node: FileSystemNode, level: number }> = ({ node, level }) => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger className="flex items-center w-full text-left py-1.5 px-2 rounded-md hover:bg-muted/50 cursor-pointer">
        <ChevronRight className={cn('h-4 w-4 mr-1 transition-transform', isOpen && 'rotate-90')} />
        {isOpen ? <FolderOpen className="h-4 w-4 mr-2 text-primary" /> : <Folder className="h-4 w-4 mr-2 text-primary" />}
        <span className="text-sm">{node.name}</span>
      </CollapsibleTrigger>
      <CollapsibleContent>
        {node.children && <FileSystemTree nodes={node.children} level={level} />}
      </CollapsibleContent>
    </Collapsible>
  );
};

const FileNode: React.FC<{ node: FileSystemNode }> = ({ node }) => {
  return (
    <div className="flex items-center py-1.5 px-2 rounded-md hover:bg-muted/50 cursor-pointer">
      <File className="h-4 w-4 mr-2 shrink-0 text-muted-foreground" />
      <span className="text-sm">{node.name}</span>
    </div>
  );
};


export function FileExplorer() {
  return (
    <div className="p-2">
      <FileSystemTree nodes={projectStructure} />
    </div>
  );
}
