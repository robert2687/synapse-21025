"use client";

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { BrainCircuit, Send, User } from "lucide-react";
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

const initialMessages = [
    {
        sender: 'ai',
        text: "Hello! I'm Synapse, your AI coding partner. How can I assist you today? You can ask me to generate code, refactor a function, or explain a concept.",
    },
]

export function ChatPanel() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = () => {
    if (input.trim()) {
      const userMessage = { sender: 'user', text: input.trim() };
      setMessages(prev => [...prev, userMessage]);
      setInput('');
      setIsLoading(true);

      // Mock AI response logic
      setTimeout(() => {
        let aiResponse;
        if (input.toLowerCase().includes('create a react component')) {
          aiResponse = {
            sender: 'ai',
            text: "Of course! Here is a simple, modern React component for a user profile card. It's ready to be dropped into your project.",
            code: `import React from 'react';

const UserProfileCard = ({ user }) => (
  <div style={{
    fontFamily: 'sans-serif',
    border: '1px solid #333',
    borderRadius: '8px',
    padding: '20px',
    maxWidth: '300px',
    backgroundColor: '#222',
    color: '#eee'
  }}>
    <img 
      src={user.avatarUrl} 
      alt={user.name} 
      style={{ width: '100px', height: '100px', borderRadius: '50%' }} 
    />
    <h2 style={{ marginTop: '10px' }}>{user.name}</h2>
    <p style={{ color: '#aaa' }}>{user.title}</p>
  </div>
);

export default UserProfileCard;`
          };
        } else if (input.toLowerCase().includes('create a python script')) {
          aiResponse = {
            sender: 'ai',
            text: "Certainly! Here is a Python script using the `requests` library to fetch and print post titles. It includes error handling for robustness.",
            code: `import requests

def fetch_and_print_titles():
    api_url = "https://jsonplaceholder.typicode.com/posts"
    try:
        response = requests.get(api_url)
        response.raise_for_status() # Raises an HTTPError for bad responses

        posts = response.json()
        print("Fetched Post Titles:")
        for post in posts:
            print(f"- {post['title']}")

    except requests.exceptions.RequestException as e:
        print(f"An error occurred: {e}")

if __name__ == "__main__":
    fetch_and_print_titles()`
          };
        } else {
            aiResponse = { sender: 'ai', text: 'I am processing your request... Here is a placeholder response.'};
        }
        setMessages(prev => [...prev, aiResponse]);
        setIsLoading(false);
      }, 1500);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-6">
          {messages.map((msg, index) => (
            <div key={index} className={cn("flex items-start gap-3", msg.sender === 'user' && 'justify-end')}>
              {msg.sender === 'ai' && (
                <Avatar className="w-8 h-8 border">
                  <AvatarFallback><BrainCircuit className="w-5 h-5 text-primary" /></AvatarFallback>
                </Avatar>
              )}
              <div className={cn("max-w-[80%] space-y-2", msg.sender === 'user' && 'text-right')}>
                <div className={cn(
                  "rounded-lg p-3 text-sm",
                  msg.sender === 'ai' ? 'bg-muted/50' : 'bg-primary text-primary-foreground'
                )}>
                  <p>{msg.text}</p>
                </div>
                {msg.code && (
                  <pre className="p-3 rounded-md bg-background border text-left font-code text-xs overflow-x-auto">
                    <code>{msg.code}</code>
                  </pre>
                )}
              </div>
              {msg.sender === 'user' && (
                <Avatar className="w-8 h-8 border">
                    <AvatarFallback><User className="w-5 h-5" /></AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-3">
                <Avatar className="w-8 h-8 border">
                  <AvatarFallback><BrainCircuit className="w-5 h-5 text-primary animate-pulse" /></AvatarFallback>
                </Avatar>
                <div className="max-w-[80%] space-y-2">
                    <div className="rounded-lg p-3 text-sm bg-muted/50">
                        <p className="animate-pulse">Thinking...</p>
                    </div>
                </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="p-4 border-t bg-card">
        <div className="relative">
          <Textarea
            placeholder="e.g., Create a React component for a profile card..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            className="pr-16 min-h-[60px]"
            disabled={isLoading}
          />
          <Button
            type="submit"
            size="icon"
            className="absolute top-1/2 right-3 -translate-y-1/2"
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
