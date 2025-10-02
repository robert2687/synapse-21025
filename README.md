# Agentic AI App Builder
This repository contains the source code for a prototype of the Agentic AI App Builder, a next-generation, browser-based Integrated Development Environment (IDE).
## Vision
The project's vision is to create a symbiotic development partner that transforms the relationship between a developer and their tools. The Agentic IDE is not a passive editor; it's an active, collaborative partner that understands intent, anticipates needs, and autonomously executes complex tasks. It merges an intuitive IDE layout with a powerful, integrated framework of AI agents to create a seamless workflow from a high-level concept to a deployed application.
This prototype simulates this workflow, allowing a user to provide a prompt and watch as a team of specialized AI agents collaboratively build a web application.
## Core Features (in this Prototype)
- **Agentic Team Simulation:** A team of specialized AI agents (Requirements Analyst, UI/UX Architect, Coders, QA, DevOps) simulate the process of building an app.
- **Supervisory Dashboard:** The main UI acts as a control center where the user can monitor the agents and the project's progress.
- **Execution Plan:** The AI Orchestrator's plan is displayed, showing the step-by-step tasks required to build the application.
- **Live File Generation:** A file explorer shows the project files as they are created by the agents in real-time.
- **Integrated Code Editor:** Powered by Monaco Editor, allowing the user to view and edit the generated code.
- **Live Preview:** An embedded iframe provides an instant preview of the web application as it's being built.
- **Resizable Layout:** The entire IDE interface is built with resizable panels for a customizable workspace.
## Technology Stack
This prototype is a self-contained React application, designed to demonstrate the core concepts with minimal setup.
- **Frontend:** React
- **Styling:** Tailwind CSS (via CDN)
- **Code Editor:** Monaco Editor (via CDN)
- **Layout:** react-resizable
- **AI Simulation:** Implemented using mock data and `setTimeout` to simulate the asynchronous, step-by-step nature of agentic workflows.
## How to Run
No build process is needed.
The application is self-contained in `agentic-app-builder.jsx`.
To run this prototype, you can use the simple HTML file provided below or integrate `agentic-app-builder.jsx` into a modern JavaScript project that supports JSX (e.g., using Vite or Create React App).
A simple `index.html` to run this would be:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Agentic AI App Builder</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  </head>
  <body>
    <div id="root"></div>
    <script type="text/babel" src="agentic-app-builder.jsx"></script>
  </body>
</html>
```

Save both files in the same directory and open `index.html` in your browser.
