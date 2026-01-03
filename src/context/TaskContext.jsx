import { createContext, useContext, useState, useEffect } from 'react';

const TaskContext = createContext();

// Sample dummy data
const initialTasks = [
  {
    id: 1,
    title: 'Complete project documentation',
    description: 'Write comprehensive documentation for the task management app',
    status: 'In-Progress',
    category: 'Work',
    priority: 'High',
    dueDate: '2024-12-31',
    createdAt: '2024-01-15'
  },
  {
    id: 2,
    title: 'Review code changes',
    description: 'Review and approve pull requests from team members',
    status: 'To-Do',
    category: 'Work',
    priority: 'Medium',
    dueDate: '2024-12-25',
    createdAt: '2024-01-14'
  },
  {
    id: 3,
    title: 'Buy groceries',
    description: 'Milk, eggs, bread, vegetables, and fruits',
    status: 'To-Do',
    category: 'Personal',
    priority: 'Low',
    dueDate: '2024-12-20',
    createdAt: '2024-01-13'
  },
  {
    id: 4,
    title: 'Finish reading book',
    description: 'Complete reading "Clean Code" by Robert Martin',
    status: 'Done',
    category: 'Learning',
    priority: 'Medium',
    dueDate: '2024-12-18',
    createdAt: '2024-01-10'
  },
  {
    id: 5,
    title: 'Plan vacation',
    description: 'Research destinations and book flights for summer vacation',
    status: 'In-Progress',
    category: 'Personal',
    priority: 'Low',
    dueDate: '2024-12-30',
    createdAt: '2024-01-12'
  }
];

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : initialTasks;
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    const newTask = {
      ...task,
      id: Date.now(),
      createdAt: new Date().toISOString().split('T')[0]
    };
    setTasks([...tasks, newTask]);
  };

  const updateTask = (id, updatedTask) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, ...updatedTask } : task));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const getTasksByCategory = (category) => {
    return tasks.filter(task => task.category === category);
  };

  const getTasksByStatus = (status) => {
    return tasks.filter(task => task.status === status);
  };

  const getCategories = () => {
    const categories = [...new Set(tasks.map(task => task.category))];
    return categories;
  };

  const value = {
    tasks,
    addTask,
    updateTask,
    deleteTask,
    getTasksByCategory,
    getTasksByStatus,
    getCategories
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};


