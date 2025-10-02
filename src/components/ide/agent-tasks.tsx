
"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Bot, Pencil, Trash2 } from "lucide-react";
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

type TaskStatus = "Pending" | "In Progress" | "Completed" | "Analyzing" | "Generating Code" | "Testing";

interface Task {
  id: number;
  agent: string;
  description: string;
  status: TaskStatus;
}

const initialTasks: Task[] = [
  {
    id: 1,
    agent: "UX/UI Designer",
    description: "Design a responsive and intuitive layout for the main application component. Focus on a clean and modern aesthetic.",
    status: "Completed",
  },
  {
    id: 2,
    agent: "Frontend Developer",
    description: "Implement the login form component with email/password fields and validation.",
    status: "Generating Code",
  },
  {
    id: 3,
    agent: "QA Engineer",
    description: "Write end-to-end tests for the user authentication flow, covering successful login, failed login, and password recovery.",
    status: "Testing",
  },
  {
    id: 4,
    agent: "Backend Developer",
    description: "Create a new API endpoint /api/users/{id} to fetch user details, ensuring it is secure and performant.",
    status: "In Progress",
  },
  {
    id: 5,
    agent: "Orchestrator",
    description: "Coordinate agent tasks for building the initial project structure.",
    status: "Analyzing",
  },
];

export function AgentTasks() {
  const { toast } = useToast();
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [newTaskDescription, setNewTaskDescription] = useState("");
  const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState("");

  const handleAddTask = () => {
    if (newTaskDescription.trim() === "") {
      toast({ title: "Error", description: "Task description cannot be empty.", variant: "destructive" });
      return;
    }
    const newTask: Task = {
      id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
      agent: "Orchestrator",
      description: newTaskDescription,
      status: "Pending",
    };
    setTasks([newTask, ...tasks]);
    setNewTaskDescription("");
    toast({ title: "Success", description: "New task delegated." });
  };
  
  const handleEditClick = (task: Task) => {
    setEditingTaskId(task.id);
    setEditingText(task.description);
  };
  
  const handleSaveEdit = (taskId: number) => {
    if (editingText.trim() === "") {
      toast({ title: "Error", description: "Task description cannot be empty.", variant: "destructive" });
      handleCancelEdit();
      return;
    }
    setTasks(tasks.map(task => task.id === taskId ? { ...task, description: editingText } : task));
    setEditingTaskId(null);
    setEditingText("");
    toast({ title: "Task Updated", description: "The task has been successfully updated." });
  };

  const handleCancelEdit = () => {
    setEditingTaskId(null);
    setEditingText("");
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>, taskId: number) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSaveEdit(taskId);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      handleCancelEdit();
    }
  };

  const handleDelete = (taskId: number) => {
    setTasks(tasks.filter(task => task.id !== taskId));
    toast({ title: "Task Removed", description: "The task has been successfully removed." });
  };

  const statusColors: Record<TaskStatus, string> = {
    "Pending": "bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border-yellow-500/30",
    "In Progress": "bg-blue-500/20 text-blue-700 dark:text-blue-400 border-blue-500/30",
    "Completed": "bg-green-500/20 text-green-700 dark:text-green-400 border-green-500/30",
    "Analyzing": "bg-purple-500/20 text-purple-700 dark:text-purple-400 border-purple-500/30",
    "Generating Code": "bg-pink-500/20 text-pink-700 dark:text-pink-400 border-pink-500/30",
    "Testing": "bg-teal-500/20 text-teal-700 dark:text-teal-400 border-teal-500/30",
  };

  return (
    <div className="flex flex-col h-full animate-fade-in-up">
      <div className="p-4 space-y-4 border-b">
        <Textarea
          placeholder="Describe a new task for the AI agents..."
          value={newTaskDescription}
          onChange={(e) => setNewTaskDescription(e.target.value)}
          className="min-h-[80px] text-sm"
        />
        <Button className="w-full" onClick={handleAddTask}>
          <Plus className="mr-2 h-4 w-4" />
          Delegate New Task
        </Button>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {tasks.map((task, i) => (
          <Card key={task.id} className="bg-muted/30 animate-fade-in-up" style={{animationDelay: `${i * 100}ms`}}>
            <CardHeader className="p-4">
              <CardTitle className="flex items-center justify-between text-base">
                <div className="flex items-center gap-2">
                  <Bot className="h-5 w-5 text-primary" />
                  <span>{task.agent}</span>
                </div>
                <Badge variant="outline" className={statusColors[task.status]}>{task.status}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 text-sm text-muted-foreground">
              {editingTaskId === task.id ? (
                <Textarea
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  onKeyDown={(e) => handleKeyDown(e, task.id)}
                  onBlur={() => handleSaveEdit(task.id)}
                  autoFocus
                  className="text-sm bg-background"
                />
              ) : (
                <p>{task.description}</p>
              )}
            </CardContent>
            <CardFooter className="p-4 pt-0 flex justify-end gap-2">
              {editingTaskId !== task.id && (
                <>
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleEditClick(task)}>
                    <Pencil className="h-4 w-4" />
                </Button>
                 <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-7 w-7 hover:bg-destructive/10 hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently delete the task.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDelete(task.id)} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
