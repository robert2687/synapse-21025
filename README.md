# Agentic AI App Builder

This repository contains the source code for a prototype of the Agentic AI App Builder, a next-generation, browser-based Integrated Development Environment (IDE).

## Vision

The project's vision is to create a symbiotic development partner that transforms the relationship between a developer and their tools. The Agentic IDE is not a passive editor; it's an active, collaborative partner that understands intent, anticipates needs, and autonomously executes complex tasks. It merges an intuitive IDE layout with a powerful, integrated framework of AI agents to create a seamless workflow from a high-level concept to a deployed application.

This prototype simulates this workflow, allowing a user to provide a prompt and watch as a team of specialized AI agents collaboratively build a web application.

## Core Features

- **Agentic IDE Framework:** A modular and scalable IDE built with Next.js and React.
- **Component-Based UI:** The user interface is composed of modern, reusable React components styled with Tailwind CSS and ShadCN UI.
- **Resizable Layout:** The entire IDE interface is built with `react-resizable-panels` for a flexible and customizable workspace.
- **Dynamic File System:** A `FileContext` provides a virtual file system, allowing for dynamic opening, closing, and editing of files within the IDE.
- **Interactive Panels:** The application features several interactive panels:
    - **File Explorer:** Navigate the virtual project structure.
    - **Editor:** A tabbed editor for viewing and modifying file contents.
    - **AI Chat:** Interact with an AI assistant for code generation and assistance.
    - **Agent Tasks:** A fully interactive task manager to delegate and track AI agent tasks, with persistence via `localStorage`.
    - **Terminal:** A simulated terminal displaying the output and progress of the AI agents.
    - **Live Preview:** A panel to display a live preview of the application being built.

## Technology Stack

- **Framework:** Next.js
- **Language:** TypeScript
- **Styling:** Tailwind CSS with ShadCN UI
- **Layout:** `react-resizable-panels`
- **State Management:** React Context API
- **AI Simulation:** Implemented using mock data and `setTimeout` to simulate the asynchronous, step-by-step nature of agentic workflows.

## How to Run

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run the Development Server:**
   ```bash
   npm run dev
   ```

3. **Open the Application:**
   Open your browser and navigate to `http://localhost:9002`.
