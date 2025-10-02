
"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { GitBranch, GitCommit, GitPullRequest, ArrowUp, ArrowDown, FileDiff, Github, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const changedFiles = [
  { name: "src/app/page.tsx", status: "M" },
  { name: "src/components/ide/header.tsx", status: "A" },
  { name: "src/app/globals.css", status: "M" },
];

export function SourceControl() {
  const { toast } = useToast();
  const [repoUrl, setRepoUrl] = useState('');
  const [isCloning, setIsCloning] = useState(false);

  const handleAction = (action: string) => {
    toast({
      title: "Action Triggered",
      description: `${action} action would be performed here.`,
    });
  };

  const handleClone = async () => {
    if (!repoUrl) {
      toast({
        variant: "destructive",
        title: "No URL provided",
        description: "Please enter a GitHub repository URL to clone.",
      });
      return;
    }
    
    setIsCloning(true);
    toast({
      title: "Cloning Repository...",
      description: "Attempting to fetch index.html from the main branch.",
    });

    try {
      // Example URL: https://github.com/user/repo
      // Raw URL: https://raw.githubusercontent.com/user/repo/main/index.html
      const url = new URL(repoUrl);
      const path = url.pathname.split('/').filter(Boolean);
      if (path.length < 2) throw new Error("Invalid GitHub repository URL.");
      
      const rawUrl = `https://raw.githubusercontent.com/${path[0]}/${path[1]}/main/index.html`;

      const response = await fetch(rawUrl);

      if (!response.ok) {
        throw new Error(`Could not fetch index.html. Status: ${response.status}`);
      }

      const htmlContent = await response.text();

      // In a real scenario, you'd update the file explorer and editor state
      // For now, we'll just show a success message with the content.
      console.log("Cloned HTML:", htmlContent);

      toast({
        title: "Clone Successful!",
        description: "Fetched index.html and logged it to the console.",
      });

    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Clone Failed",
        description: error.message || "An unknown error occurred.",
      });
    } finally {
      setIsCloning(false);
    }
  };


  return (
    <div className="flex flex-col h-full animate-fade-in-up">
      <div className="p-4 space-y-4">
        <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Github className="w-4 h-4 text-primary" />
              <span className="font-semibold">Clone from Repository</span>
            </div>
            <div className="flex gap-2">
              <Input 
                placeholder="https://github.com/user/repo" 
                className="text-sm"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                disabled={isCloning}
              />
              <Button size="sm" onClick={handleClone} disabled={isCloning}>
                {isCloning ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Clone'}
              </Button>
            </div>
        </div>
      </div>
      <Separator />
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-primary" />
            <span className="font-semibold">main</span>
          </div>
          <div className="flex gap-1">
             <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleAction('Pull')}>
                <ArrowDown className="w-4 h-4" />
             </Button>
             <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleAction('Push')}>
                <ArrowUp className="w-4 h-4" />
             </Button>
          </div>
        </div>
        <Textarea placeholder="Commit message..." className="min-h-[60px] text-sm" />
        <Button className="w-full" onClick={() => handleAction('Commit')}>
          <GitCommit className="mr-2 h-4 w-4" />
          Commit to 'main'
        </Button>
      </div>
      <Separator />
      <div className="flex-1 overflow-y-auto p-2">
        <h3 className="text-sm font-medium px-2 mb-2">Changes ({changedFiles.length})</h3>
        <ul className="space-y-1">
          {changedFiles.map((file) => (
            <li key={file.name} className="flex items-center justify-between p-2 rounded-md hover:bg-muted/50 cursor-pointer text-sm">
                <span className="truncate">{file.name}</span>
                <div className="flex items-center gap-2">
                    <span className={`font-mono text-xs ${file.status === 'A' ? 'text-green-500' : 'text-yellow-500'}`}>{file.status}</span>
                    <FileDiff className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

    