"use client";
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { FileText, Bot, Code, Play, Terminal, LayoutTemplate, Folder, File, ChevronRight, ChevronDown, User, Settings, Bell, GitBranch, Share2, PlusCircle, Send } from 'lucide-react';

// Mock Data - Simulované dáta pre prototyp
const initialFileStructure = {
  name: 'projekt-receptov',
  type: 'folder',
  children: [
    {
      name: 'src',
      type: 'folder',
      children: [
        {
          name: 'components',
          type: 'folder',
          children: [
            { name: 'Button.jsx', type: 'file' },
            { name: 'RecipeCard.jsx', type: 'file' },
          ],
        },
        {
          name: 'pages',
          type: 'folder',
          children: [
            { name: 'HomePage.jsx', type: 'file' },
            { name: 'LoginPage.jsx', type: 'file', status: 'generating' },
          ],
        },
        { name: 'App.jsx', type: 'file' },
        { name: 'index.css', type: 'file' },
      ],
    },
    { name: 'package.json', type: 'file' },
    { name: 'README.md', type: 'file' },
  ],
};

const initialAgents = [
  { id: 1, name: 'Requirements Analyst', status: 'Idle', progress: 0 },
  { id: 2, name: 'UI/UX Architect', status: 'Idle', progress: 0 },
  { id: 3, name: 'Frontend Coder', status: 'Idle', progress: 0 },
  { id: 4, name: 'Backend Coder', status: 'Idle', progress: 0 },
  { id: 5, name: 'QA & Security Agent', status: 'Idle', progress: 0 },
  { id: 6, name: 'DevOps & Deployment', status: 'Idle', progress: 0 },
];

const codeContent = {
  'LoginPage.jsx': `
import React, { useState } from 'react';

// Generované Frontend Coder Agentom
// Úloha: Vytvoriť prihlasovací formulár

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Implementovať volanie na Supabase Auth
    console.log('Prihlasovanie s:', { email, password });
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center">Prihlásenie</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="text-sm font-medium">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="text-sm font-medium">Heslo</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
          <button type="submit" className="w-full py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700">
            Prihlásiť sa
          </button>
        </form>
      </div>
    </div>
  );
}
  `,
};

// Komponenty UI
const FileTree = ({ node, level = 0 }) => {
  const [isOpen, setIsOpen] = useState(level < 2);
  const isFolder = node.type === 'folder';

  const toggleOpen = () => {
    if (isFolder) {
      setIsOpen(!isOpen);
    }
  };

  const Icon = isFolder ? Folder : File;
  const ChevronIcon = isOpen ? ChevronDown : ChevronRight;

  return (
    <div>
      <div
        className={`flex items-center py-1.5 px-2 rounded-md cursor-pointer hover:bg-gray-700/50 ${node.status === 'generating' ? 'text-yellow-400 animate-pulse' : 'text-gray-300'}`}
        style={{ paddingLeft: `${level * 16 + 4}px` }}
        onClick={toggleOpen}
      >
        {isFolder ? <ChevronIcon size={16} className="mr-2 flex-shrink-0" /> : <div className="w-4 mr-2"></div>}
        <Icon size={16} className="mr-2 flex-shrink-0" />
        <span className="truncate text-sm">{node.name}</span>
      </div>
      {isFolder && isOpen && node.children && (
        <div>
          {node.children.map((child, index) => (
            <FileTree key={index} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

const AgentStatus = ({ agents }) => (
  <div className="p-4">
    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Stav Agentov</h3>
    <div className="space-y-4">
      {agents.map(agent => (
        <div key={agent.id}>
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm text-gray-300">{agent.name}</span>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
              agent.status === 'Pracuje' ? 'bg-blue-500/20 text-blue-300' : 
              agent.status === 'Dokončené' ? 'bg-green-500/20 text-green-300' :
              'bg-gray-600/50 text-gray-400'
            }`}>
              {agent.status}
            </span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-1.5">
            <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${agent.progress}%`, transition: 'width 0.5s' }}></div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ChatMessage = ({ msg }) => {
    const Icon = msg.sender === 'user' ? User : Bot;
    const bgColor = msg.sender === 'user' ? 'bg-blue-600/30' : 'bg-gray-700/50';
    const alignment = msg.sender === 'user' ? 'justify-end' : 'justify-start';

    return (
        <div className={`flex ${alignment} mb-4`}>
            <div className={`flex items-start gap-3 max-w-xl`}>
                {msg.sender === 'ai' && <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center flex-shrink-0"><Icon size={18} className="text-gray-300" /></div>}
                <div className={`${bgColor} p-3 rounded-lg`}>
                    <p className="text-sm text-gray-200" dangerouslySetInnerHTML={{ __html: msg.text }}></p>
                </div>
                 {msg.sender === 'user' && <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0"><Icon size={18} className="text-white" /></div>}
            </div>
        </div>
    );
};

const ChatView = ({ messages, onSendMessage }) => {
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = () => {
        if (input.trim()) {
            onSendMessage(input);
            setInput('');
        }
    };

    return (
        <div className="h-full flex flex-col bg-gray-800/50">
            <div className="flex-1 overflow-y-auto p-6">
                {messages.map((msg, index) => (
                    <ChatMessage key={index} msg={msg} />
                ))}
                <div ref={messagesEndRef} />
            </div>
            <div className="p-4 border-t border-gray-700">
                <div className="relative">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Zadajte pokyn pre orchestrátora... (napr. 'Vytvor prihlasovaciu stránku')"
                        className="w-full bg-gray-700 text-gray-200 placeholder-gray-400 rounded-lg py-3 pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button onClick={handleSend} className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white transition-colors">
                        <Send size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
};

const CodeEditorView = ({ content }) => (
    <div className="h-full bg-[#1e1e1e] p-4 overflow-auto font-mono text-sm">
        <pre><code className="language-jsx text-gray-300">{content}</code></pre>
    </div>
);

const CanvasView = () => (
    <div className="h-full bg-gray-800 flex items-center justify-center text-gray-400">
        <div className="text-center">
            <LayoutTemplate size={64} className="mx-auto mb-4"/>
            <h3 className="text-xl font-semibold">Gemini Canvas</h3>
            <p>Miesto pre vizuálne prototypovanie a kolaboráciu s UI/UX Agentom.</p>
        </div>
    </div>
);


const LivePreview = () => (
    <div className="h-full bg-white rounded-lg overflow-hidden">
         <div className="w-full h-full">
            {/* Toto je simulovaný náhľad. V reálnej aplikácii by tu bol iframe. */}
            <div className="flex items-center justify-center h-full bg-gray-100">
                <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md border">
                    <h2 className="text-2xl font-bold text-center text-gray-800">Prihlásenie</h2>
                    <form className="space-y-6">
                    <div>
                        <label htmlFor="email-preview" className="text-sm font-medium text-gray-700">Email</label>
                        <input id="email-preview" type="email" className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" />
                    </div>
                    <div>
                        <label htmlFor="password-preview" className="text-sm font-medium text-gray-700">Heslo</label>
                        <input id="password-preview" type="password" className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500" />
                    </div>
                    <button type="submit" className="w-full py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700" onClick={(e) => e.preventDefault()}>
                        Prihlásiť sa
                    </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
);

const LogsView = ({ logs }) => {
    const logsEndRef = useRef(null);
    useEffect(() => {
        logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [logs]);

    return (
        <div className="h-full bg-black font-mono text-xs text-gray-300 p-4 overflow-y-auto">
            {logs.map((log, index) => (
                <div key={index} className="flex">
                    <span className="text-gray-500 mr-4">{log.timestamp}</span>
                    <span className={log.color || 'text-green-400'}>{`[${log.agent}]`}</span>
                    <span className="text-gray-300 ml-2">{log.message}</span>
                </div>
            ))}
            <div ref={logsEndRef}/>
        </div>
    );
};


// Hlavný App Komponent
export default function App() {
  const [fileStructure, setFileStructure] = useState(initialFileStructure);
  const [agents, setAgents] = useState(initialAgents);
  const [centerView, setCenterView] = useState('chat');
  const [rightView, setRightView] = useState('preview');
  const [messages, setMessages] = useState([
    { sender: 'ai', text: 'Vitajte v **Agentic**! Som váš AI projektový manažér a orchestrátor. Povedzte mi, čo by ste chceli vytvoriť.' }
  ]);
  const [logs, setLogs] = useState([]);
  const [activeCodeFile, setActiveCodeFile] = useState('LoginPage.jsx');

  const addLog = useCallback((agent, message, color = 'text-green-400') => {
      const timestamp = new Date().toLocaleTimeString();
      setLogs(prev => [...prev, { timestamp, agent, message, color }]);
  }, []);

  const runAgentWorkflow = useCallback(() => {
    let currentAgents = [...initialAgents];
    
    const updateAgent = (id, status, progress) => {
        currentAgents = currentAgents.map(a => a.id === id ? { ...a, status, progress } : a);
        setAgents([...currentAgents]);
    };

    addLog('Orchestrator', 'Prijatá požiadavka na vytvorenie prihlasovacej stránky.', 'text-yellow-300');
    
    setTimeout(() => {
        addLog('Orchestrator', 'Analyzujem požiadavky...');
        updateAgent(1, 'Pracuje', 50);
    }, 500);

    setTimeout(() => {
        updateAgent(1, 'Pracuje', 100);
        addLog('Requirements Analyst', 'Špecifikácie extrahované. Vstup: text, Výstup: PRD.', 'text-cyan-400');
    }, 1500);

    setTimeout(() => {
        updateAgent(1, 'Dokončené', 100);
        addLog('Orchestrator', 'Priraďujem úlohu UI/UX Architektovi.');
        updateAgent(2, 'Pracuje', 25);
    }, 2000);

    setTimeout(() => {
        addLog('UI/UX Architect', 'Generujem wireframe v Gemini Canvas...', 'text-purple-400');
        updateAgent(2, 'Pracuje', 75);
        setCenterView('canvas');
    }, 3000);

    setTimeout(() => {
        updateAgent(2, 'Dokončené', 100);
        addLog('Orchestrator', 'Návrh schválený. Priraďujem úlohu Frontend Coderovi.');
        updateAgent(3, 'Pracuje', 10);
    }, 4500);
    
    setTimeout(() => {
        addLog('Frontend Coder', 'Vytváram súbor `src/pages/LoginPage.jsx`...', 'text-pink-400');
        updateAgent(3, 'Pracuje', 30);
        setFileStructure(prev => {
            // This is a simplified update. A real implementation would be recursive.
            const newStruct = JSON.parse(JSON.stringify(prev));
            newStruct.children[0].children[1].children[1].status = 'generating';
            return newStruct;
        });
    }, 5500);

    setTimeout(() => {
        addLog('Frontend Coder', 'Píšem React kód pre prihlasovací formulár.', 'text-pink-400');
        updateAgent(3, 'Pracuje', 80);
        setCenterView('code');
        setActiveCodeFile('LoginPage.jsx');
    }, 7000);

    setTimeout(() => {
        updateAgent(3, 'Dokončené', 100);
        addLog('Frontend Coder', 'Komponent `LoginPage` je pripravený na revíziu.', 'text-pink-400');
        setFileStructure(prev => {
            const newStruct = JSON.parse(JSON.stringify(prev));
            newStruct.children[0].children[1].children[1].status = 'done';
            return newStruct;
        });
        setMessages(prev => [...prev, { sender: 'ai', text: 'Frontend Coder dokončil implementáciu `LoginPage.jsx`. Kód je pripravený na revíziu v záložke **Kód** a náhľad je dostupný v **Živom náhľade**.' }]);
    }, 9000);
    
    setTimeout(() => {
        addLog('Orchestrator', 'Priraďujem úlohu QA Agentovi.');
        updateAgent(5, 'Pracuje', 20);
    }, 9500);

    setTimeout(() => {
        addLog('QA & Security', 'Spúšťam unit testy pre `LoginPage.jsx`...', 'text-teal-400');
        updateAgent(5, 'Pracuje', 70);
    }, 10500);

    setTimeout(() => {
        updateAgent(5, 'Dokončené', 100);
        addLog('QA & Security', 'Testy prešli. Pokrytie: 85%. Žiadne kritické zraniteľnosti.', 'text-teal-400');
        setMessages(prev => [...prev, { sender: 'ai', text: 'QA Agent potvrdil kvalitu a bezpečnosť kódu. Čakám na vaše schválenie alebo ďalšie pokyny.' }]);
    }, 12000);

  }, [addLog]);


  const handleSendMessage = useCallback((text) => {
    setMessages(prev => [...prev, { sender: 'user', text }]);
    
    if (text.toLowerCase().includes('prihlasovaciu stránku')) {
        setTimeout(() => {
            setMessages(prev => [...prev, { sender: 'ai', text: 'Rozumiem. Spúšťam pracovný postup na vytvorenie prihlasovacej stránky. Budem vás informovať o priebehu.' }]);
            runAgentWorkflow();
        }, 1000);
    } else {
        setTimeout(() => {
            setMessages(prev => [...prev, { sender: 'ai', text: 'Váš pokyn bol zaznamenaný. Momentálne som nakonfigurovaný na demo workflow pre "prihlasovaciu stránku". Skúste zadať tento pokyn.' }]);
        }, 1000);
    }
  }, [runAgentWorkflow]);

  return (
    <div className="bg-gray-900 text-white h-screen flex flex-col font-sans antialiased">
      {/* Header */}
      <header className="flex items-center justify-between h-14 px-4 border-b border-gray-700 flex-shrink-0">
        <div className="flex items-center space-x-4">
          <Bot size={24} className="text-blue-400" />
          <h1 className="text-lg font-bold">Agentic</h1>
          <div className="flex items-center bg-gray-700/50 px-3 py-1 rounded-md text-sm">
            <GitBranch size={14} className="mr-2" />
            <span>main</span>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button className="flex items-center bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-md text-sm font-semibold">
            <Share2 size={14} className="mr-2" />
            Zdieľať
          </button>
          <Bell size={20} className="text-gray-400 hover:text-white cursor-pointer" />
          <Settings size={20} className="text-gray-400 hover:text-white cursor-pointer" />
          <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center font-bold text-sm">
            P
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel */}
        <div className="w-1/5 min-w-[280px] bg-gray-800/50 border-r border-gray-700 flex flex-col">
          <div className="p-4 border-b border-gray-700">
            <h2 className="text-md font-semibold">Prieskumník</h2>
          </div>
          <div className="flex-1 overflow-y-auto py-2">
            <FileTree node={fileStructure} />
          </div>
          <div className="border-t border-gray-700 flex-shrink-0">
            <AgentStatus agents={agents} />
          </div>
        </div>

        {/* Center Panel */}
        <div className="w-2/5 flex flex-col border-r border-gray-700">
          <div className="flex-shrink-0 border-b border-gray-700">
            <div className="flex space-x-1 p-2">
              <button onClick={() => setCenterView('chat')} className={`flex items-center px-4 py-2 text-sm rounded-md ${centerView === 'chat' ? 'bg-gray-700' : 'hover:bg-gray-700/50'}`}>
                <Bot size={16} className="mr-2" /> Chat
              </button>
              <button onClick={() => setCenterView('code')} className={`flex items-center px-4 py-2 text-sm rounded-md ${centerView === 'code' ? 'bg-gray-700' : 'hover:bg-gray-700/50'}`}>
                <Code size={16} className="mr-2" /> Kód
              </button>
              <button onClick={() => setCenterView('canvas')} className={`flex items-center px-4 py-2 text-sm rounded-md ${centerView === 'canvas' ? 'bg-gray-700' : 'hover:bg-gray-700/50'}`}>
                <LayoutTemplate size={16} className="mr-2" /> Canvas
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-hidden">
            {centerView === 'chat' && <ChatView messages={messages} onSendMessage={handleSendMessage} />}
            {centerView === 'code' && <CodeEditorView content={codeContent[activeCodeFile] || 'Vyberte súbor na zobrazenie kódu.'} />}
            {centerView === 'canvas' && <CanvasView />}
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-2/5 flex flex-col bg-gray-800/30">
          <div className="flex-shrink-0 border-b border-gray-700">
            <div className="flex space-x-1 p-2">
              <button onClick={() => setRightView('preview')} className={`flex items-center px-4 py-2 text-sm rounded-md ${rightView === 'preview' ? 'bg-gray-700' : 'hover:bg-gray-700/50'}`}>
                <Play size={16} className="mr-2" /> Živý náhľad
              </button>
              <button onClick={() => setRightView('logs')} className={`flex items-center px-4 py-2 text-sm rounded-md ${rightView === 'logs' ? 'bg-gray-700' : 'hover:bg-gray-700/50'}`}>
                <Terminal size={16} className="mr-2" /> Logy
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {rightView === 'preview' && <LivePreview />}
            {rightView === 'logs' && <LogsView logs={logs} />}
          </div>
        </div>
      </div>
    </div>
  );
}
