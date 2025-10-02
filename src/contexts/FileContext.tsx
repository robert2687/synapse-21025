
"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

// --- MOCK FILE DATA ---
const initialFileContent = {
    'src/index.tsx': `import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);`,
    'src/App.tsx': `import React from "react";

function App() {
  return (
    <div style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      <h1>🚀 AI Generated App</h1>
      <p>This is your starter React + Firebase scaffold.</p>
    </div>
  );
}

export default App;`,
    'package.json': `{
  "name": "ai-generated-app",
  "version": "1.0.0",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "serve": "vite preview",
    "lint": "eslint . --ext .ts,.tsx"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "firebase": "^11.0.0"
  },
  "devDependencies": {
    "typescript": "^5.3.0",
    "vite": "^5.0.0",
    "eslint": "^9.0.0"
  }
}`,
    '.env.example': `FIREBASE_API_KEY=your-api-key
FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_STORAGE_BUCKET=your-project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your-sender-id
FIREBASE_APP_ID=your-app-id`,
    'firebase.json': `{
  "hosting": {
    "public": "dist",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
    "rewrites": [
      { "source": "**", "destination": "/index.html" }
    ]
  }
}`,
    'Dockerfile': `FROM node:20-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 5173
CMD ["npm", "run", "serve"]`,
    'README.md': `# AI Generated App Scaffold

This repo is a minimal starter for testing your agentic pipeline.

## Quickstart
\`\`\`bash
npm install
npm run dev
\`\`\`
## Deploy
Firebase: \`firebase deploy\`

Docker: \`docker build -t ai-app . && docker run -p 5173:5173 ai-app\`
`,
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
    'tsconfig.json': `{
  "compilerOptions": {
    "target": "ESNext",
    "useDefineForClassFields": true,
    "lib": ["DOM", "DOM.Iterable", "ESNext"],
    "allowJs": false,
    "skipLibCheck": true,
    "esModuleInterop": false,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "module": "ESNext",
    "moduleResolution": "Node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}`
};

const initialProjectStructure: FileSystemNode[] = [
    {
        id: 'src',
        path: 'src',
        name: 'src',
        type: 'folder',
        children: [
            { id: 'src/App.tsx', path: 'src/App.tsx', name: 'App.tsx', type: 'file', content: initialFileContent['src/App.tsx'] },
            { id: 'src/index.tsx', path: 'src/index.tsx', name: 'index.tsx', type: 'file', content: initialFileContent['src/index.tsx'] },
        ],
    },
    {
        id: 'artifacts',
        path: 'artifacts',
        name: 'artifacts',
        type: 'folder',
        children: [
            { id: 'artifacts/plan.json', path: 'artifacts/plan.json', name: 'plan.json', type: 'file', content: '' },
            {
                id: 'artifacts/generated',
                path: 'artifacts/generated',
                name: 'generated',
                type: 'folder',
                children: [],
            },
            {
                id: 'artifacts/logs',
                path: 'artifacts/logs',
                name: 'logs',
                type: 'folder',
                children: [],
            },
        ],
    },
    { id: 'package.json', path: 'package.json', name: 'package.json', type: 'file', content: initialFileContent['package.json'] },
    { id: 'tsconfig.json', path: 'tsconfig.json', name: 'tsconfig.json', type: 'file', content: initialFileContent['tsconfig.json'] },
    { id: '.env.example', path: '.env.example', name: '.env.example', type: 'file', content: initialFileContent['.env.example'] },
    { id: 'firebase.json', path: 'firebase.json', name: 'firebase.json', type: 'file', content: initialFileContent['firebase.json'] },
    { id: 'Dockerfile', path: 'Dockerfile', name: 'Dockerfile', type: 'file', content: initialFileContent['Dockerfile'] },
    { id: 'pipeline.json', path: 'pipeline.json', name: 'pipeline.json', type: 'file', content: initialFileContent['pipeline.json'] },
    { id: 'README.md', path: 'README.md', name: 'README.md', type: 'file', content: initialFileContent['README.md'] },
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
