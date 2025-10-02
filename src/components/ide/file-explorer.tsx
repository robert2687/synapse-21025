"use client";
import React, { useState } from 'react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { ChevronRight, File, Folder, FolderOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useFiles, FileSystemNode } from '@/contexts/FileContext';

const FileSystemTree: React.FC<{ nodes: FileSystemNode[], level?: number }> = ({ nodes, level = 0 }) => {
  const { openFile } = useFiles();

  return (
    <div>
      {nodes.map((node) => (
        <div key={node.path} style={{ paddingLeft: `${level * 16}px` }}>
          {node.type === 'folder' ? (
            <FolderNode node={node} level={level + 1} />
          ) : (
            <FileNode node={node} onFileClick={() => openFile(node.id, node.name, node.content || '')}/>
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

const FileNode: React.FC<{ node: FileSystemNode, onFileClick: () => void }> = ({ node, onFileClick }) => {
  return (
    <div onClick={onFileClick} className="flex items-center py-1.5 px-2 rounded-md hover:bg-muted/50 cursor-pointer">
      <File className="h-4 w-4 mr-2 shrink-0 text-muted-foreground" />
      <span className="text-sm">{node.name}</span>
    </div>
  );
};

export function FileExplorer() {
  const { fileTree } = useFiles();
  return (
    <div className="p-2">
      <FileSystemTree nodes={fileTree} />
    </div>
  );
}
