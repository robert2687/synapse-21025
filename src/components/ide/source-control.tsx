
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { GitBranch, GitCommit, GitPullRequest, ArrowUp, ArrowDown, FileDiff, Github } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const changedFiles = [
  { name: "src/app/page.tsx", status: "M" },
  { name: "src/components/ide/header.tsx", status: "A" },
  { name: "src/app/globals.css", status: "M" },
];

export function SourceControl() {
  const { toast } = useToast();

  const handleAction = (action: string) => {
    toast({
      title: "Action Triggered",
      description: `${action} action would be performed here.`,
    });
  };

  const handleClone = () => {
    toast({
      title: "Cloning Repository",
      description: "Attempting to clone from the provided URL...",
    });
  }

  return (
    <div className="flex flex-col h-full animate-fade-in-up">
      <div className="p-4 space-y-4">
        <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Github className="w-4 h-4 text-primary" />
              <span className="font-semibold">Clone from Repository</span>
            </div>
            <div className="flex gap-2">
              <Input placeholder="https://github.com/user/repo.git" className="text-sm" />
              <Button size="sm" onClick={handleClone}>Clone</Button>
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

    