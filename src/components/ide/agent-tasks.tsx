
"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Bot, Pencil, Trash2, CheckCircle, Circle } from "lucide-react";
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
} from "@/components/ui/alert-dialog";
import { cn } from '@/lib/utils';

type TaskStatus = "Pending" | "In Progress" | "Completed" | "Analyzing" | "Generating Code" | "Testing";
type FilterStatus = "all" | "active" | "completed";
type SortOption = "date" | "alphabetical";

interface Task {
  id: number;
  agent: string;
  description: string;
  status: TaskStatus;
  completed: boolean;
  createdAt: number;
}

const initialTasks: Task[] = [
  {
    id: 1, agent: "UX/UI Designer", description: "Design a responsive and intuitive layout for the main application component.", status: "Completed", completed: true, createdAt: Date.now() - 200000
  },
  {
    id: 2, agent: "Frontend Developer", description: "Implement the login form component with email/password fields and validation.", status: "Generating Code", completed: false, createdAt: Date.now() - 180000
  },
  {
    id: 3, agent: "QA Engineer", description: "Write end-to-end tests for the user authentication flow.", status: "Testing", completed: false, createdAt: Date.now() - 160000
  },
  {
    id: 4, agent: "Backend Developer", description: "Create a new API endpoint /api/users/{id} to fetch user details.", status: "In Progress", completed: false, createdAt: Date.now() - 140000
  },
  {
    id: 5, agent: "Orchestrator", description: "Coordinate agent tasks for building the initial project structure.", status: "Analyzing", completed: false, createdAt: Date.now() - 120000
  },
];


export function AgentTasks() {
  const { toast } = useToast();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskDescription, setNewTaskDescription] = useState("");
  const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState("");
  const [filter, setFilter] = useState<FilterStatus>("all");
  const [sort, setSort] = useState<SortOption>("date");

  useEffect(() => {
    try {
      const storedTasks = localStorage.getItem("agent-tasks");
      if (storedTasks) {
        setTasks(JSON.parse(storedTasks));
      } else {
        setTasks(initialTasks);
      }
    } catch (error) {
      console.error("Failed to load tasks from localStorage", error);
      setTasks(initialTasks);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("agent-tasks", JSON.stringify(tasks));
    } catch (error) {
      console.error("Failed to save tasks to localStorage", error);
      toast({ title: "Storage Error", description: "Could not save tasks.", variant: "destructive" });
    }
  }, [tasks, toast]);
  

  const handleAddTask = () => {
    if (newTaskDescription.trim() === "") {
      toast({ title: "Error", description: "Task description cannot be empty.", variant: "destructive" });
      return;
    }
    const newTask: Task = {
      id: Date.now(),
      agent: "Orchestrator",
      description: newTaskDescription,
      status: "Pending",
      completed: false,
      createdAt: Date.now(),
    };
    setTasks(prevTasks => [newTask, ...prevTasks]);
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

  const toggleComplete = (taskId: number) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };
  
  const filteredAndSortedTasks = useMemo(() => {
    return tasks
      .filter(task => {
        if (filter === 'active') return !task.completed;
        if (filter === 'completed') return task.completed;
        return true;
      })
      .sort((a, b) => {
        if (sort === 'alphabetical') {
          return a.description.localeCompare(b.description);
        }
        // Default to 'date'
        return b.createdAt - a.createdAt;
      });
  }, [tasks, filter, sort]);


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

       <div className="p-4 flex items-center justify-between gap-4 border-b bg-muted/20">
          <Select value={filter} onValueChange={(value: FilterStatus) => setFilter(value)}>
            <SelectTrigger className="w-full text-xs">
              <SelectValue placeholder="Filter tasks" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Tasks</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
          <Select value={sort} onValueChange={(value: SortOption) => setSort(value)}>
            <SelectTrigger className="w-full text-xs">
              <SelectValue placeholder="Sort tasks" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date">Sort by Date</SelectItem>
              <SelectItem value="alphabetical">Sort Alphabetically</SelectItem>
            </SelectContent>
          </Select>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {filteredAndSortedTasks.map((task, i) => (
          <Card key={task.id} className={cn("bg-muted/30 animate-fade-in-up", task.completed && "opacity-60")} style={{animationDelay: `${i * 100}ms`}}>
            <CardHeader className="p-4 flex flex-row items-start gap-4">
               <Checkbox 
                id={`task-${task.id}`}
                checked={task.completed}
                onCheckedChange={() => toggleComplete(task.id)}
                className="mt-1"
               />
               <div className="grid gap-1.5 leading-none w-full">
                <CardTitle className="flex items-center justify-between text-base">
                  <div className="flex items-center gap-2">
                    <Bot className="h-5 w-5 text-primary" />
                    <span className={cn(task.completed && "line-through")}>{task.agent}</span>
                  </div>
                  <Badge variant="outline" className={statusColors[task.status]}>{task.status}</Badge>
                </CardTitle>
                <CardContent className="p-0 text-sm text-muted-foreground">
                  {editingTaskId === task.id ? (
                    <Textarea
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      onKeyDown={(e) => handleKeyDown(e, task.id)}
                      onBlur={() => handleSaveEdit(task.id)}
                      autoFocus
                      className="text-sm bg-background mt-2"
                    />
                  ) : (
                    <p className={cn("pt-1", task.completed && "line-through")}>{task.description}</p>
                  )}
                </CardContent>
              </div>
            </CardHeader>

            <CardFooter className="p-4 pt-0 flex justify-end gap-2">
              {editingTaskId !== task.id && (
                <>
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleEditClick(task)} disabled={task.completed}>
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
        {filteredAndSortedTasks.length === 0 && (
            <div className="text-center py-10 text-muted-foreground">
                <p>No tasks found.</p>
                <p className="text-xs">Try changing your filter or adding a new task.</p>
            </div>
        )}
      </div>
    </div>
  );
}

