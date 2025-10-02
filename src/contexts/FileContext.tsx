
"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

// --- MOCK FILE DATA ---
const initialFileContent = {
    'pipeline.json': `{
  "name": "app-generation-pipeline",
  "version": "1.0",
  "stages": [
    {
      "id": "plan",
      "agent": "planner",
      "input": "user_prompt.md",
      "output": "artifacts/plan.json",
      "description": "Break down the user request into a tech stack, file tree, and dependencies."
    },
    {
      "id": "generate",
      "agent": "codegen",
      "input": "artifacts/plan.json",
      "output": "artifacts/generated/",
      "description": "Generate React/Firebase code according to the plan."
    },
    {
      "id": "validate",
      "agent": "validator",
      "input": "artifacts/generated/",
      "output": "artifacts/logs/validation.log",
      "description": "Run lint, type-check, and build to ensure code is production-ready."
    },
    {
      "id": "package",
      "agent": "packager",
      "input": "artifacts/generated/",
      "output": "repo-root/src/",
      "description": "Copy validated files into src/, update package.json, and prepare for deploy."
    },
    {
      "id": "deploy",
      "agent": "publisher",
      "input": "repo-root/",
      "output": "artifacts/logs/deploy.log",
      "description": "Deploy to Firebase Hosting or build Docker image."
    }
  ]
}`,
    '.env.example': `
# Firebase Project
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_API_KEY=your-firebase-api-key
FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
FIREBASE_DATABASE_URL=https://your-project-id.firebaseio.com
FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your-sender-id
FIREBASE_APP_ID=your-app-id
FIREBASE_MEASUREMENT_ID=your-measurement-id

# App Config
REACT_APP_API_BASE_URL=http://localhost:5001/your-project-id/us-central1/api
`,
    'Dockerfile': `
# Stage 1: Build React app
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Production container
FROM node:20-alpine
WORKDIR /app

# Install Firebase CLI globally
RUN npm install -g firebase-tools

# Copy build artifacts and functions
COPY --from=builder /app/build ./build
# COPY functions ./functions # Assuming functions are in a separate folder
COPY firebase.json ./
COPY .firebaserc ./

# Expose port for local emulation
EXPOSE 5000

CMD ["firebase", "emulators:start", "--only", "hosting"]
`,
    'README.md': `# Agentic AI App Builder

This repository contains the source code for a prototype of the Agentic AI App Builder, a next-generation, browser-based Integrated Development Environment (IDE).

## Vision

The project's vision is to create a symbiotic development partner that transforms the relationship between a developer and their tools. The Agentic IDE is not a passive editor; it's an active, collaborative partner that understands intent, anticipates needs, and autonomously executes complex tasks. It merges an intuitive IDE layout with a powerful, integrated framework of AI agents to create a seamless workflow from a high-level concept to a deployed application.

This prototype simulates this workflow, allowing a user to provide a prompt and watch as a team of specialized AI agents collaboratively build a web application.

## Core Features

- **Agentic IDE Framework:** A modular and scalable IDE built with Next.js and React.
- **Component-Based UI:** The user interface is composed of modern, reusable React components styled with Tailwind CSS and ShadCN UI.
- **Resizable Layout:** The entire IDE interface is built with \`react-resizable-panels\` for a flexible and customizable workspace.
- **Dynamic File System:** A \`FileContext\` provides a virtual file system, allowing for dynamic opening, closing, and editing of files within the IDE.

## Technology Stack

- **Framework:** Next.js
- **Language:** TypeScript
- **Styling:** Tailwind CSS with ShadCN UI
- **Layout:** \`react-resizable-panels\`
- **State Management:** React Context API
- **AI Simulation:** Implemented using mock data and \`setTimeout\` to simulate the asynchronous, step-by-step nature of agentic workflows.

## How to Run

1. **Install Dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

2. **Run the Development Server:**
   \`\`\`bash
   npm run dev
   \`\`\`

3. **Open the Application:**
   Open your browser and navigate to \`http://localhost:9002\`.
`,
    '.github/workflows/deploy.yml': `name: Firebase CI/CD

on:
  push:
    branches:
      - main
  pull_request:
    branches:
      - main
    types: [opened, synchronize, reopened, closed]

jobs:
  build:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [18, 20]
    name: Build (Node.js \${{ matrix.node-version }})
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: \${{ matrix.node-version }}
          cache: 'npm'
      - run: npm ci
      - run: npm run build --if-present

  deploy:
    if: github.event_name == 'push'
    needs: build
    runs-on: ubuntu-latest
    name: Deploy
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 20
          cache: 'npm'
      - run: npm ci
      - run: npm install -g firebase-tools
      - name: Deploy to Firebase
        run: firebase deploy --only hosting --project $PROJECT_ID
        env:
          PROJECT_ID: \${{ secrets.FIREBASE_PROJECT_ID }}
          FIREBASE_TOKEN: \${{ secrets.FIREBASE_TOKEN }}
`,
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
    --background: 0 0% 100%;
    --foreground: 224 71.4% 4.1%;
    --card: 0 0% 100%;
    --card-foreground: 224 71.4% 4.1%;
    --popover: 0 0% 100%;
    --popover-foreground: 224 71.4% 4.1%;
    --primary: 220 70% 50%;
    --primary-foreground: 210 20% 98%;
    --secondary: 220 14.3% 95.9%;
    --secondary-foreground: 222.2 47.4% 11.2%;
    --muted: 220 14.3% 95.9%;
    --muted-foreground: 220 8.9% 46.1%;
    --accent: 220 14.3% 95.9%;
    --accent-foreground: 222.2 47.4% 11.2%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 20% 98%;
    --border: 220 13% 91%;
    --input: 220 13% 91%;
    --ring: 224 71.4% 4.1%;
    --radius: 0.5rem;
  }
  .dark {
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
  "name": "ai-generated-app",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev --port 9002",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "react": "^18",
    "react-dom": "^18",
    "next": "14.2.3",
    "firebase": "^11.9.1",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.0",
    "lucide-react": "^0.378.0",
    "react-resizable-panels": "^2.0.18",
    "tailwind-merge": "^2.3.0",
    "tailwindcss-animate": "^1.0.7"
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
      id: '.github',
      path: '.github',
      name: '.github',
      type: 'folder',
      children: [
        {
          id: '.github/workflows',
          path: '.github/workflows',
          name: 'workflows',
          type: 'folder',
          children: [
            { id: '.github/workflows/deploy.yml', path: '.github/workflows/deploy.yml', name: 'deploy.yml', type: 'file', content: initialFileContent['.github/workflows/deploy.yml'] },
          ],
        },
      ],
    },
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
    { id: 'pipeline.json', path: 'pipeline.json', name: 'pipeline.json', type: 'file', content: initialFileContent['pipeline.json'] },
    { id: 'Dockerfile', path: 'Dockerfile', name: 'Dockerfile', type: 'file', content: initialFileContent['Dockerfile'] },
    { id: 'README.md', path: 'README.md', name: 'README.md', type: 'file', content: initialFileContent['README.md'] },
    { id: 'package.json', path: 'package.json', name: 'package.json', type: 'file', content: initialFileContent['package.json'] },
    { id: '.env.example', path: '.env.example', name: '.env.example', type: 'file', content: initialFileContent['.env.example'] },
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
