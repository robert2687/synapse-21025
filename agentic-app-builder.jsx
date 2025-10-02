// This is a self-contained React app. To run, create an index.html file with React, ReactDOM, and Babel, and link to this file.
// It uses Tailwind CSS via a CDN for styling.

const { useState, useEffect, useRef, useCallback } = React;
const {
  PanelGroup,
  Panel,
  PanelResizeHandle,
} = ReactResizable;

// --- MOCK DATA ---
const initialExecutionPlan = [
  { id: 1, text: "Set up project structure", status: "completed" },
  { id: 2, text: "Design database schema", status: "completed" },
  { id: 3, text: "Develop API endpoints for users", status: "in-progress" },
  { id: 4, text: "Create frontend login component", status: "pending" },
  { id: 5, text: "Implement state management", status: "pending" },
  { id: 6, text: "Write unit tests for API", status: "pending" },
  { id: 7, text: "Deploy to staging environment", status: "pending" },
];

const initialAgents = [
    { name: 'Requirements Analyst', status: 'Idle', details: 'Awaiting project brief' },
    { name: 'UI/UX Architect', status: 'Idle', details: 'Awaiting wireframe requirements' },
    { name: 'Frontend Coder', status: 'Idle', details: 'Awaiting components spec' },
    { name: 'Backend Coder', status: 'Idle', details: 'Awaiting API spec' },
    { name: 'QA & Security', status: 'Idle', details: 'Awaiting code to test' },
    { name: 'DevOps & Deployment', status: 'Idle', details: 'Awaiting deployment manifest' },
];

const initialFileTree = {
  name: "app-project",
  type: "folder",
  children: [
    { name: "package.json", type: "file", content: '{ "name": "app-project" }' },
    { name: "README.md", type: "file", content: "# My New App" },
  ],
};

const generatedFiles = {
    "src/index.js": "console.log('Hello, Agentic World!');",
    "src/App.js": "import React from 'react';\n\nfunction App() {\n  return <h1>Welcome!</h1>;\n}\n\nexport default App;",
    "src/components/Button.js": "import React from 'react';\n\nconst Button = () => <button>Click Me</button>;\n\nexport default Button;",
};

// --- ICONS (as stateless functional components) ---
const FolderIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
  </svg>
);
const FileIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
  </svg>
);
const CheckCircleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const DotsCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-400 animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
const CircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


// --- UI COMPONENTS ---

const FileTree = ({ node, level = 0, onFileSelect }) => {
  const isFolder = node.type === 'folder';
  return (
    <div style={{ paddingLeft: `${level * 1.25}rem` }}>
      <div className="flex items-center py-1.5 px-2 rounded-md hover:bg-gray-700/50 cursor-pointer" onClick={() => !isFolder && onFileSelect(node)}>
        <span className="text-sky-400 mr-2">{isFolder ? <FolderIcon /> : <FileIcon />}</span>
        <span className="text-sm">{node.name}</span>
      </div>
      {isFolder && node.children && node.children.map(child => (
        <FileTree key={child.name} node={child} level={level + 1} onFileSelect={onFileSelect} />
      ))}
    </div>
  );
};

const AgentStatus = ({ agents }) => (
  <div>
    <h3 className="text-xs font-semibold uppercase text-gray-400 tracking-wider mb-3">Agent Status</h3>
    <div className="space-y-4">
      {agents.map(agent => (
        <div key={agent.name} className="flex items-start">
            <span className={`h-3 w-3 rounded-full mr-3 mt-1 shrink-0 ${agent.status === 'Active' ? 'bg-green-400 animate-pulse' : 'bg-gray-600'}`}></span>
          <div>
            <p className="text-sm font-medium">{agent.name}</p>
            <p className="text-xs text-gray-400">{agent.details}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ExecutionPlan = ({ plan }) => (
  <div>
    <h3 className="text-xs font-semibold uppercase text-gray-400 tracking-wider mb-3">Execution Plan</h3>
    <ul className="space-y-2">
      {plan.map(task => (
        <li key={task.id} className="flex items-center text-sm">
          <span className="mr-3">
            {task.status === 'completed' && <CheckCircleIcon />}
            {task.status === 'in-progress' && <DotsCircleIcon />}
            {task.status === 'pending' && <CircleIcon />}
          </span>
          <span className={`${task.status === 'completed' ? 'text-gray-500 line-through' : ''}`}>{task.text}</span>
        </li>
      ))}
    </ul>
  </div>
);

const CodeEditor = ({ file }) => {
  const [content, setContent] = useState(file ? file.content : 'Select a file to view its content.');

  useEffect(() => {
    setContent(file ? file.content : 'Select a file to view its content.');
  }, [file]);
  
  // In a real app, this would be a Monaco Editor instance.
  // For this prototype, a simple textarea simulates the editor.
  return (
    <div className="h-full flex flex-col bg-[#1e1e1e]">
      <div className="flex-shrink-0 p-2 px-4 bg-gray-800 text-sm text-gray-300 border-b border-gray-700">
        {file ? file.name : 'No file selected'}
      </div>
      <textarea 
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full h-full bg-transparent text-gray-300 p-4 font-mono text-sm resize-none focus:outline-none"
      />
    </div>
  );
};

const LivePreview = ({ htmlContent }) => (
    <div className="h-full flex flex-col">
        <div className="flex-shrink-0 p-2 px-4 bg-gray-800 text-sm text-gray-300 border-b border-gray-700">
            Live Preview
        </div>
        <iframe
            srcDoc={htmlContent}
            title="Live Preview"
            className="w-full h-full bg-white"
            sandbox="allow-scripts"
        />
    </div>
);

const Terminal = ({ logs }) => {
  const endOfLogsRef = useRef(null);
  useEffect(() => {
    endOfLogsRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="h-full flex flex-col bg-black">
      <div className="flex-shrink-0 p-2 px-4 bg-gray-800 text-sm text-gray-300 border-b border-gray-700">
        Agent Terminal
      </div>
      <div className="p-4 font-mono text-xs text-gray-300 overflow-y-auto h-full">
        {logs.map((log, i) => (
          <div key={i} className="flex">
            <span className="text-gray-500 mr-4">{log.time}</span>
            <span className="text-green-400 font-bold w-28 shrink-0">{`[${log.source}]`}</span>
            <span>{log.message}</span>
          </div>
        ))}
        <div ref={endOfLogsRef} />
      </div>
    </div>
  );
};


// --- MAIN APP COMPONENT ---
function App() {
  const [prompt, setPrompt] = useState('');
  const [agents, setAgents] = useState(initialAgents);
  const [fileTree, setFileTree] = useState(initialFileTree);
  const [activeFile, setActiveFile] = useState(null);
  const [terminalLogs, setTerminalLogs] = useState([]);
  const [executionPlan, setExecutionPlan] = useState(initialExecutionPlan);
  const [previewHtml, setPreviewHtml] = useState('<h1>App Preview</h1><p>Click "Run Workflow" to start the simulation.</p>');

  const addLog = useCallback((source, message) => {
    const time = new Date().toLocaleTimeString();
    setTerminalLogs(prev => [...prev, { time, source, message }]);
  }, []);

  const handleFileSelect = (file) => {
    setActiveFile(file);
    addLog('IDE', `User opened file: ${file.name}`);
  };

  const runSimulation = () => {
    addLog('Orchestrator', `Received prompt: "${prompt}"`);
    addLog('Orchestrator', 'Starting agentic workflow...');
    let currentPlan = [...initialExecutionPlan];
    let currentFiles = JSON.parse(JSON.stringify(initialFileTree));

    const updatePlanStatus = (id, status) => {
      currentPlan = currentPlan.map(t => t.id === id ? { ...t, status } : t);
      setExecutionPlan([...currentPlan]);
    };
    
    // Simulate Requirements Analyst
    setTimeout(() => {
        setAgents(prev => prev.map(a => a.name === 'Requirements Analyst' ? {...a, status: 'Active', details: 'Analyzing prompt...'} : a));
        addLog('Req. Analyst', 'Parsing user requirements from prompt.');
        updatePlanStatus(1, 'in-progress');
    }, 1000);

    setTimeout(() => {
        setAgents(prev => prev.map(a => a.name === 'Requirements Analyst' ? {...a, status: 'Idle', details: 'Requirements documented.'} : a));
        addLog('Req. Analyst', 'Created feature list and user stories.');
        updatePlanStatus(1, 'completed');
    }, 3000);

    // Simulate UI/UX Architect
    setTimeout(() => {
        setAgents(prev => prev.map(a => a.name === 'UI/UX Architect' ? {...a, status: 'Active', details: 'Designing components...'} : a));
        addLog('UI/UX Architect', 'Generating wireframes and component structure.');
        updatePlanStatus(2, 'in-progress');
    }, 4000);

    setTimeout(() => {
        setAgents(prev => prev.map(a => a.name === 'UI/UX Architect' ? {...a, status: 'Idle', details: 'Design complete.'} : a));
        addLog('UI/UX Architect', 'Component designs handed off to coders.');
        updatePlanStatus(2, 'completed');
    }, 6000);
    
    // Simulate Backend Coder
    setTimeout(() => {
        setAgents(prev => prev.map(a => a.name === 'Backend Coder' ? {...a, status: 'Active', details: 'Creating API endpoints...'} : a));
        addLog('Backend Coder', 'Setting up Express server...');
        updatePlanStatus(3, 'in-progress');
    }, 7000);

    // Simulate Frontend Coder creating files
    setTimeout(() => {
        setAgents(prev => prev.map(a => a.name === 'Frontend Coder' ? {...a, status: 'Active', details: 'Generating file structure...'} : a));
        addLog('Frontend Coder', 'Creating directory: src/');
        
        currentFiles.children.push({ name: 'src', type: 'folder', children: [] });
        setFileTree(JSON.parse(JSON.stringify(currentFiles)));
    }, 8000);
    
    setTimeout(() => {
        addLog('Frontend Coder', `Writing file: src/index.js`);
        const srcFolder = currentFiles.children.find(c => c.name === 'src');
        const newFile = { name: 'index.js', type: 'file', content: generatedFiles['src/index.js'] };
        srcFolder.children.push(newFile);
        setFileTree(JSON.parse(JSON.stringify(currentFiles)));
    }, 9000);
    
    setTimeout(() => {
        addLog('Frontend Coder', `Writing file: src/App.js`);
        const srcFolder = currentFiles.children.find(c => c.name === 'src');
        const newFile = { name: 'App.js', type: 'file', content: generatedFiles['src/App.js'] };
        srcFolder.children.push(newFile);
        setFileTree(JSON.parse(JSON.stringify(currentFiles)));
        setPreviewHtml(`
            <div style="font-family: sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh;">
                <h1>Welcome!</h1>
                <p>Generated by Frontend Coder Agent.</p>
            </div>
        `);
    }, 10000);
    
    setTimeout(() => {
        setAgents(prev => prev.map(a => a.name === 'Backend Coder' ? {...a, status: 'Idle', details: 'API endpoints created.'} : a));
        addLog('Backend Coder', 'Finished creating /api/users.');
        updatePlanStatus(3, 'completed');
        
        setAgents(prev => prev.map(a => a.name === 'Frontend Coder' ? {...a, status: 'Idle', details: 'Initial components created.'} : a));
        addLog('Frontend Coder', 'Finished creating initial components.');
        updatePlanStatus(4, 'completed');
        addLog('Orchestrator', 'Workflow complete. Awaiting next command.');
    }, 12000);
  };


  return (
    <div className="h-screen bg-gray-900 text-gray-200 flex flex-col font-sans">
      <header className="flex-shrink-0 flex items-center justify-between p-3 bg-gray-800 border-b border-gray-700">
        <h1 className="text-xl font-bold">Agentic AI App Builder</h1>
        <div className="flex items-center w-1/2 bg-gray-900 border border-gray-700 rounded-lg px-3">
          <input 
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter a prompt for your app... (e.g., 'Create a simple todo list app')" 
            className="w-full bg-transparent p-2 focus:outline-none"
          />
          <button onClick={runSimulation} className="bg-sky-600 hover:bg-sky-500 rounded-md text-white font-semibold px-4 py-1.5 ml-2">Run Workflow</button>
        </div>
        <div className="text-sm">Prototype v0.1</div>
      </header>

      <main className="flex-grow flex overflow-hidden">
        <PanelGroup direction="horizontal">
          <Panel defaultSize={20} minSize={15}>
            <div className="h-full flex flex-col p-4 space-y-6 overflow-y-auto">
              <FileTree node={fileTree} onFileSelect={handleFileSelect} />
            </div>
          </Panel>
          <PanelResizeHandle className="w-1 bg-gray-700 hover:bg-sky-500 transition-colors" />
          <Panel defaultSize={50} minSize={30}>
            <PanelGroup direction="vertical">
              <Panel defaultSize={60} minSize={20}>
                <CodeEditor file={activeFile} />
              </Panel>
              <PanelResizeHandle className="h-1 bg-gray-700 hover:bg-sky-500 transition-colors" />
              <Panel defaultSize={40} minSize={20}>
                <Terminal logs={terminalLogs} />
              </Panel>
            </PanelGroup>
          </Panel>
          <PanelResizeHandle className="w-1 bg-gray-700 hover:bg-sky-500 transition-colors" />
          <Panel defaultSize={30} minSize={20}>
            <PanelGroup direction="vertical">
                <Panel defaultSize={50} minSize={20}>
                    <LivePreview htmlContent={previewHtml} />
                </Panel>
                <PanelResizeHandle className="h-1 bg-gray-700 hover:bg-sky-500 transition-colors" />
                <Panel defaultSize={50} minSize={20}>
                    <div className="h-full flex flex-col p-4 space-y-6 overflow-y-auto">
                        <ExecutionPlan plan={executionPlan} />
                        <div className="border-t border-gray-700 pt-6">
                            <AgentStatus agents={agents} />
                        </div>
                    </div>
                </Panel>
            </PanelGroup>
          </Panel>
        </PanelGroup>
      </main>
    </div>
  );
}

// Since we're not using a bundler, we need to find React-Resizable in the window object.
// This is a workaround for using this library via a CDN.
const ReactResizable = window.ReactResizable;

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
