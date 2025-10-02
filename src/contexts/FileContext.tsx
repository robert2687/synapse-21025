
"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

// --- MOCK FILE DATA ---
const initialFileContent = {
    'src/app/page.tsx': `"use client";

import { AgenticIDE } from "@/components/ide/agentic-ide";

export default function Home() {
  return <AgenticIDE />;
}`,
    'src/app/layout.tsx': `import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"

export const metadata: Metadata = {
  title: 'Synapse IDE',
  description: 'The next-generation autonomous development environment.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Code+Pro:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}`,
    'src/app/globals.css': `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 224 71.4% 4.1%;
    --foreground: 210 20% 98%;
    --card: 224 71.4% 4.1%;
    --card-foreground: 210 20% 98%;
    --popover: 224 71.4% 4.1%;
    --popover-foreground: 210 20% 98%;
    --primary: 210 20% 98%;
    --primary-foreground: 220.9 39.3% 11%;
    --secondary: 215 27.9% 16.9%;
    --secondary-foreground: 210 20% 98%;
    --muted: 215 27.9% 16.9%;
    --muted-foreground: 217.9 10.6% 64.9%;
    --accent: 215 27.9% 16.9%;
    --accent-foreground: 210 20% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 20% 98%;
    --border: 215 27.9% 16.9%;
    --input: 215 27.9% 16.9%;
    --ring: 216 12.2% 83.9%;
    --chart-1: 220 70% 50%;
    --chart-2: 160 60% 45%;
    --chart-3: 30 80% 55%;
    --chart-4: 280 65% 60%;
    --chart-5: 340 75% 55%;
    --sidebar-background: 224 71.4% 6.1%;
    --sidebar-foreground: 210 20% 98%;
    --sidebar-primary: 210 20% 98%;
    --sidebar-primary-foreground: 220.9 39.3% 11%;
    --sidebar-accent: 215 27.9% 16.9%;
    --sidebar-accent-foreground: 210 20% 98%;
    --sidebar-border: 215 27.9% 16.9%;
    --sidebar-ring: 216 12.2% 83.9%;
    --radius: 0.5rem;
  }
}
@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}`,
    'package.json': `{
  "name": "synapse-ide",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "react": "^18",
    "react-dom": "^18",
    "next": "14.2.3"
  },
  "devDependencies": {
    "typescript": "^5",
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "postcss": "^8",
    "tailwindcss": "^3.4.1",
    "eslint": "^8",
    "eslint-config-next": "14.2.3"
  }
}`,
};

const initialProjectStructure: FileSystemNode[] = [
    {
      id: 'src',
      path: 'src',
      name: 'src',
      type: 'folder',
      children: [
        {
          id: 'src/app',
          path: 'src/app',
          name: 'app',
          type: 'folder',
          children: [
            { id: 'src/app/globals.css', path: 'src/app/globals.css', name: 'globals.css', type: 'file', content: initialFileContent['src/app/globals.css'] },
            { id: 'src/app/layout.tsx', path: 'src/app/layout.tsx', name: 'layout.tsx', type: 'file', content: initialFileContent['src/app/layout.tsx'] },
            { id: 'src/app/page.tsx', path: 'src/app/page.tsx', name: 'page.tsx', type: 'file', content: initialFileContent['src/app/page.tsx'] },
          ],
        },
      ],
    },
    { id: 'package.json', path: 'package.json', name: 'package.json', type: 'file', content: initialFileContent['package.json'] },
];
  
// --- TYPES ---
export interface FileSystemNode {
    id: string;
    path: string;
    name: string;
    type: 'file' | 'folder';
    children?: FileSystemNode[];
    content?: string;
}
  
interface FileContextType {
    fileTree: FileSystemNode[];
    openFiles: { id: string; name: string }[];
    activeFile: string | null;
    fileContents: { [key: string]: string };
    openFile: (id: string, name: string, content: string) => void;
    closeFile: (id: string) => void;
    setActiveFile: (id: string) => void;
    updateFileContent: (id: string, content: string) => void;
}

// --- CONTEXT ---
const FileContext = createContext<FileContextType | null>(null);

// --- PROVIDER ---
export const FileProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [fileTree, setFileTree] = useState<FileSystemNode[]>(initialProjectStructure);
    const [openFiles, setOpenFiles] = useState<{ id: string; name: string }[]>([]);
    const [activeFile, setActiveFile] = useState<string | null>(null);
    const [fileContents, setFileContents] = useState<{ [key: string]: string }>(initialFileContent);

    const openFile = (id: string, name: string, content: string) => {
        if (!openFiles.some(f => f.id === id)) {
            setOpenFiles(prev => [...prev, { id, name }]);
        }
        if (!fileContents.hasOwnProperty(id)) {
            setFileContents(prev => ({ ...prev, [id]: content }));
        }
        setActiveFile(id);
    };

    const closeFile = (id: string) => {
        setOpenFiles(prev => prev.filter(f => f.id !== id));
        if (activeFile === id) {
            const newActiveFile = openFiles.filter(f => f.id !== id)[0]?.id || null;
            setActiveFile(newActiveFile);
        }
    };

    const updateFileContent = (id: string, content: string) => {
        setFileContents(prev => ({ ...prev, [id]: content }));
    };

    return (
        <FileContext.Provider value={{
            fileTree,
            openFiles,
            activeFile,
            fileContents,
            openFile,
            closeFile,
            setActiveFile,
            updateFileContent
        }}>
            {children}
        </FileContext.Provider>
    );
};

// --- HOOK ---
export const useFiles = () => {
    const context = useContext(FileContext);
    if (!context) {
        throw new Error('useFiles must be used within a FileProvider');
    }
    return context;
};
