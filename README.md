# TaskFlow

A modern, minimalist task management application built with React 19, Vite, and TailwindCSS. TaskFlow helps users organize their tasks, track progress, and boost productivity with a clean, intuitive interface.

## Features

Task Management - Create, read, update, and delete tasks
Status Tracking - Track tasks by status (To-Do, In-Progress, Done)
Category Organization - Organize tasks into custom categories
Priority Levels - Set task priorities (Low, Medium, High)
Due Dates - Add and track task due dates
Search & Filter - Search tasks and filter by status or category
Responsive Design - Fully responsive interface for desktop and mobile
Local Storage - Data persists in browser's local storage
Real-time Notifications - Toast notifications for user actions
State-based Navigation - Simple, lightweight navigation without routing libraries

## Technology Stack

Core Dependencies

React 19.2.0 - A JavaScript library for building user interfaces
Vite 7.2.7 - Next generation frontend tooling for fast development
TailwindCSS 3.x - Utility-first CSS framework for rapid UI development
Lucide React 0.561.0 - Beautiful & consistent icon toolkit

Development Dependencies

@vitejs/plugin-react - Official Vite plugin for React
TailwindCSS Plugins - tailwindcss-animate for animations and transitions, tailwind-merge to merge Tailwind CSS classes without style conflicts
Class Variance Authority - Build variant-based components
clsx - Utility for constructing className strings conditionally

## Installation

Prerequisites

Node.js 18.x or higher
npm package manager

Steps

1. Clone the repository
git clone <repository-url>
cd "Task System"

2. Install dependencies
npm install

3. Start the development server
npm run dev

4. Open your browser and navigate to http://localhost:5173

## Project Structure

Task System/
public/ - Static assets
  vite.svg - Vite logo
src/
  components/ - Reusable UI components
    Layout.jsx - Main layout component with navigation
    Modal.jsx - Modal dialog component
    SearchBar.jsx - Search input component
    TaskCard.jsx - Individual task display card
    TaskList.jsx - List of tasks with filtering
    Toast.jsx - Toast notification system
  context/ - React Context providers
    NotificationContext.jsx - Notification state management
    TaskContext.jsx - Task data management
  pages/ - Page components
    About.jsx - About page with app information
    AddTask.jsx - Add task modal page
    Categories.jsx - Category management and filtering
    Home.jsx - Dashboard/home page
    Landing.jsx - Landing page
    Tasks.jsx - All tasks view
  App.jsx - Main application component
  index.css - Global styles and Tailwind imports
  main.jsx - Application entry point
index.html - HTML template
package.json - Project dependencies and scripts
tailwind.config.js - TailwindCSS configuration
vite.config.js - Vite configuration
README.md - This file

## Architecture

Component Hierarchy

App
  NotificationProvider
    TaskProvider
      Landing (when on landing page)
      Layout (when on other pages)
        Header
        Sidebar (desktop)
        Mobile Menu
        Main Content
          Home
          Tasks
          AddTask
          Categories
          About
        Footer
  ToastContainer

Navigation System

TaskFlow uses a state-based navigation system instead of traditional routing libraries. Navigation is managed through:

State - currentPage state in App.jsx tracks the current view
Navigation Function - navigateTo(page, params) function handles page transitions
Props - onNavigate callback passed to child components for navigation

Available Pages:
landing - Landing page
home - Dashboard/home page
tasks - All tasks view
add-task - Add task modal
categories - Category management
about - About page

## Components

Layout.jsx

Purpose - Main layout component that provides navigation, header, sidebar, and footer structure.

Props:
children - Child components to render in the main content area
currentPage - Current active page identifier
onNavigate - Navigation callback function

Features:
Responsive sidebar navigation for desktop
Mobile hamburger menu with slide-in drawer
Quick stats display (To-Do, In-Progress, Done counts)
Header with logo and New Task button
Footer with copyright information

State:
mobileMenuOpen - Controls mobile menu visibility

Modal.jsx

Purpose - Reusable modal dialog component for displaying content in an overlay.

Props:
isOpen - Controls modal visibility
onClose - Callback when modal is closed
title - Modal title
children - Modal content

Features:
Backdrop click to close
Escape key to close
Smooth fade-in animation
Responsive sizing

SearchBar.jsx

Purpose - Search input component for filtering tasks.

Props:
value - Current search value
onChange - Callback when search value changes
placeholder - Input placeholder text

Features:
Search icon
Clear button when value exists
Focus styling
Responsive width

TaskCard.jsx

Purpose - Individual task display card with edit and delete functionality.

Props:
task - Task object containing task data
onEdit - Callback when edit button is clicked
onDelete - Callback when delete button is clicked
onStatusChange - Callback when status is changed

Task Object Structure:
id - Unique identifier
title - Task title
description - Task description
category - Task category
priority - Priority: Low, Medium, High
status - Status: To-Do, In-Progress, Done
dueDate - ISO date string
createdAt - ISO timestamp
updatedAt - ISO timestamp

Features:
Status indicator with color coding
Priority badge
Due date display with overdue highlighting
Hover actions (edit, delete)
Status toggle

TaskList.jsx

Purpose - Displays a list of tasks with filtering and empty state handling.

Props:
tasks - Array of task objects to display
onEdit - Callback when a task is edited
onDelete - Callback when a task is deleted
onStatusChange - Callback when task status changes
emptyMessage - Message to display when no tasks exist

Features:
Responsive grid layout
Empty state with illustration
Task card rendering
Filtering support

Toast.jsx

Purpose - Toast notification system for displaying temporary messages.

Exports:
Toast - Individual toast component
ToastContainer - Container for managing multiple toasts
useNotification - Hook for triggering notifications

Notification Object:
id - Unique identifier
type - success, error, info, warning
message - Notification message
duration - Display duration in milliseconds

Features:
Auto-dismiss after duration
Manual dismiss button
Multiple toast support
Slide-in animation
Color-coded by type

## Context Providers

TaskContext.jsx

Purpose - Provides global state management for tasks and task-related operations.

Provider Value:
tasks - Array of all tasks
addTask - Add a new task
updateTask - Update an existing task
deleteTask - Delete a task
getTasksByCategory - Get tasks by category
getTasksByStatus - Get tasks by status
getCategories - Get all unique categories

State:
tasks - Array of task objects, persisted to localStorage

Functions:

addTask(task)
Adds a new task to the task list.

Parameters:
task - Task object (without id, createdAt, updatedAt)

Returns: void

updateTask(id, updates)
Updates an existing task.

Parameters:
id - Task ID to update
updates - Partial task object with fields to update

Returns: void

deleteTask(id)
Deletes a task from the task list.

Parameters:
id - Task ID to delete

Returns: void

getTasksByCategory(category)
Returns all tasks in a specific category.

Parameters:
category - Category name

Returns: array of tasks

getTasksByStatus(status)
Returns all tasks with a specific status.

Parameters:
status - Status (To-Do, In-Progress, Done)

Returns: array of tasks

getCategories()
Returns an array of unique category names.

Returns: array of category names

NotificationContext.jsx

Purpose - Provides global state management for toast notifications.

Provider Value:
showNotification - Trigger a notification

State:
notifications - Array of active notification objects

Functions:

showNotification(message, type)
Displays a toast notification.

Parameters:
message - Notification message
type - Notification type (success, error, info, warning)

Returns: void

## Pages

Landing.jsx

Purpose - Landing page with app introduction and call-to-action buttons.

Props:
onNavigate - Navigation callback

Features:
Hero section with app logo and tagline
Get Started button to navigate to home
Learn More button to navigate to about page
Gradient background
Fade-in animation

Home.jsx

Purpose - Dashboard page displaying task statistics, quick actions, and recent tasks.

Props:
onNavigate - Navigation callback

Features:
Task statistics cards (Total, To-Do, In-Progress, Done)
Quick action buttons (Add Task, View All, Categories)
Recent tasks list (last 5 tasks)
Task overview with progress bars
Productivity card with call-to-action

Tasks.jsx

Purpose - Display all tasks with search and filtering capabilities.

Features:
Search bar for filtering tasks
Filter by status (All, To-Do, In-Progress, Done)
Task list with all tasks
Empty state handling

AddTask.jsx

Purpose - Modal page for adding new tasks.

Props:
onNavigate - Navigation callback

Features:
Task form with fields:
  Title (required)
  Description
  Category (required)
  Priority (Low, Medium, High)
  Due date
Form validation
Auto-close after submission
Navigate to home on close

Categories.jsx

Purpose - Category management and task filtering by category.

Props:
categoryFilter - Active category filter
onNavigate - Navigation callback

Features:
Category statistics cards
Click to filter tasks by category
Back button to return to all categories
Task list for selected category

About.jsx

Purpose - About page with app information and technology stack.

Props:
onNavigate - Navigation callback

Features:
App description
Key features list
Technology stack display
Create Your First Task button

## State Management

TaskFlow uses React Context API for global state management:

TaskContext
Manages all task-related state and operations:
Task CRUD operations
Task filtering and querying
Data persistence via localStorage

NotificationContext
Manages notification state:
Toast notifications
Auto-dismiss logic
Multiple notification queue

Local State
Individual components manage their own local state:
Form inputs
Modal visibility
Mobile menu state
Search/filter values

## Styling

TailwindCSS Configuration

The project uses TailwindCSS with custom CSS variables for theming:

CSS Variables:
--color-background - Primary background color
--color-surface - Surface/card background color
--color-surface-alt - Alternate surface color
--color-text - Primary text color
--color-text-muted - Muted text color
--color-primary - Primary brand color
--color-primary-hover - Hover state for primary
--color-accent - Accent color
--color-border - Border color
--color-border-light - Light border color
--color-success - Success state color
--color-warning - Warning state color
--color-error - Error state color
--color-info - Info state color

Custom Animations

Defined in tailwind.config.js:
animate-fade-in - Fade in animation
animate-slide-in-left - Slide in from left animation
animate-slide-in-right - Slide in from right animation

Responsive Breakpoints

sm - 640px and up
md - 768px and up
lg - 1024px and up
xl - 1280px and up

## Data Persistence

TaskFlow uses browser localStorage for data persistence:

Storage Structure

Key - taskflow_tasks

Value - JSON stringified array of task objects

Persistence Logic

Tasks are automatically saved to localStorage on any CRUD operation
Tasks are loaded from localStorage on application initialization
If no tasks exist in localStorage, an empty array is used
Data persists across browser sessions

Data Schema

Each task follows this schema:

id - UUID or unique identifier
title - Required, max 200 characters
description - Optional, max 1000 characters
category - Required, max 50 characters
priority - Low, Medium, High
status - To-Do, In-Progress, Done
dueDate - ISO 8601 date string or null
createdAt - ISO 8601 timestamp
updatedAt - ISO 8601 timestamp

## API Reference

useTasks Hook

Custom hook for accessing task context.

Usage:
import { useTasks } from './context/TaskContext';

const { tasks, addTask, updateTask, deleteTask } = useTasks();

Returns: TaskContext value object

useNotification Hook

Custom hook for accessing notification context.

Usage:
import { useNotification } from './context/NotificationContext';

const { showNotification } = useNotification();

showNotification('Task created successfully', 'success');

Returns: NotificationContext value object

## Development

Available Scripts

npm run dev - Start development server with hot reload
npm run build - Build for production
npm run preview - Preview production build locally

Development Server

The development server runs on http://localhost:5173 by default.

Features:
Hot Module Replacement (HMR)
Fast refresh
Source maps
Error overlay

Code Style

The project follows these conventions:
Functional components with hooks
Arrow functions for callbacks
Descriptive variable and function names
Consistent indentation (2 spaces)
JSX with proper closing tags

## Building for Production

Build Command

npm run build

Build Output

Build artifacts are created in the dist/ directory:
Optimized and minified JavaScript
Optimized CSS
Hashed filenames for caching
Asset bundling

Preview Production Build

npm run preview

This serves the production build locally for testing.

Deployment

Vercel


