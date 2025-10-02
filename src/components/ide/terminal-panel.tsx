
"use client";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Wand2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const terminalOutput = [
    { type: 'info', text: 'Spawning agent process...' },
    { type: 'info', text: '[Orchestrator] Analyzing user prompt: "Create a login page"' },
    { type: 'info', text: '[Orchestrator] Task identified. Assigning to UX/UI Designer.' },
    { type: 'success', text: '[UX/UI Designer] Task received. Generating wireframes and component design...' },
    { type: 'success', text: '[UX/UI Designer] Design complete. Passing specifications to Frontend Developer.' },
    { type: 'info', text: '[Orchestrator] Task assigned to Frontend Developer.' },
    { type: 'success', text: '[Frontend Developer] Task received. Generating file: src/app/login/page.tsx' },
    { type: 'info', text: '[Linter] Running on 5 files...' },
    { 
      type: 'error', 
      text: 'Error: `user` is declared but its value is never read. (no-unused-vars)',
      file: 'src/components/ide/header.tsx:15:7'
    },
    { 
      type: 'warning', 
      text: 'Warning: Using `==` is not recommended, use `===` instead. (eqeqeq)',
      file: 'src/lib/utils.ts:25:10'
    },
    { type: 'success', text: '[Frontend Developer] Code generation complete. Passing to QA Agent.'},
    { type: 'info', text: '[QA Agent] Running tests on generated code...'},
    { type: 'success', text: '[QA Agent] All tests passed!'},
    { type: 'prompt', text: 'synapse-ide> ' },
];

export function TerminalPanel() {
  const { toast } = useToast();

  const handleFix = (errorText: string) => {
    toast({
        title: "AI Auto-Fix",
        description: `Agent is attempting to fix: "${errorText}"`,
    })
  }

  return (
    <div className="flex flex-col h-full bg-black text-white font-code text-sm animate-fade-in">
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-2">
          {terminalOutput.map((line, index) => (
            <div key={index} className="flex items-start" style={{animation: `fadeInUp 0.5s ease-out ${index * 50}ms backwards`}}>
              {line.type === 'prompt' ? (
                <>
                  <span className="text-green-400">{line.text}</span>
                  <span className="bg-gray-200 w-2 h-4 animate-pulse ml-1"></span>
                </>
              ) : (
                <div className="w-full">
                  <span
                    className={
                      line.type === 'error'
                        ? 'text-red-400'
                        : line.type === 'warning'
                        ? 'text-yellow-400'
                        : line.type === 'success'
                        ? 'text-green-400'
                        : 'text-gray-300'
                    }
                  >
                    {line.text}
                  </span>
                  {line.file && <span className="text-gray-500 ml-2"> at {line.file}</span>}
                  {line.type === 'error' && (
                     <Button variant="ghost" size="sm" className="ml-4 h-6 text-xs text-primary hover:bg-primary/20 hover:text-primary" onClick={() => handleFix(line.text)}>
                        <Wand2 className="h-3 w-3 mr-1.5" />
                        Auto-Fix with AI
                     </Button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}

    
