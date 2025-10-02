"use client";

import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { X } from "lucide-react";
import { Button } from '@/components/ui/button';
import { useFiles } from '@/contexts/FileContext';

export function EditorPanel() {
  const { openFiles, activeFile, setActiveFile, closeFile, fileContents, updateFileContent } = useFiles();

  const handleCloseTab = (e: React.MouseEvent, fileId: string) => {
    e.stopPropagation();
    closeFile(fileId);
  };

  if (openFiles.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-background p-4 text-center">
        <h3 className="text-lg font-medium text-muted-foreground">No files open</h3>
        <p className="text-sm text-muted-foreground">Select a file from the explorer to begin editing.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-background">
      <Tabs value={activeFile || ''} onValueChange={setActiveFile} className="flex-1 flex flex-col">
        <TabsList className="bg-card/80 rounded-none justify-start border-b h-11 p-0 px-2 gap-2">
          {openFiles.map((file) => (
            <div key={file.id} className="relative group">
              <TabsTrigger 
                value={file.id}
                className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-background data-[state=active]:shadow-none hover:bg-muted/50 transition-none flex items-center gap-2 pr-8"
              >
                {file.name}
              </TabsTrigger>
              <Button
                variant="ghost" 
                size="icon" 
                className="absolute top-1/2 right-1 -translate-y-1/2 h-5 w-5 rounded-md hover:bg-muted opacity-0 group-hover:opacity-100 data-[state=active]:opacity-100 z-10"
                onClick={(e) => handleCloseTab(e, file.id)}
              >
                <X className="h-3.5 w-3.5" />
              </Button>
            </div>
          ))}
        </TabsList>
        {openFiles.map((file) => (
          <TabsContent key={file.id} value={file.id} className="flex-1 flex flex-col mt-0">
            <textarea
                value={fileContents[file.id] || ''}
                onChange={(e) => updateFileContent(file.id, e.target.value)}
                className="flex-1 w-full p-4 bg-background font-code text-sm outline-none resize-none leading-relaxed tracking-wide"
                spellCheck="false"
            />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
