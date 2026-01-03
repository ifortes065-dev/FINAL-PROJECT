import { useState, useMemo } from 'react';
import { useTasks } from '../context/TaskContext';
import TaskList from '../components/TaskList';
import SearchBar from '../components/SearchBar';

const Tasks = () => {
  const { tasks } = useTasks();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  const categories = useMemo(() => {
    return [...new Set(tasks.map(task => task.category))];
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    let filtered = tasks;

    if (searchTerm) {
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (statusFilter !== 'All') {
      filtered = filtered.filter(task => task.status === statusFilter);
    }

    if (categoryFilter !== 'All') {
      filtered = filtered.filter(task => task.category === categoryFilter);
    }

    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'oldest':
          return new Date(a.createdAt) - new Date(b.createdAt);
        case 'title':
          return a.title.localeCompare(b.title);
        case 'priority':
          const priorityOrder = { High: 3, Medium: 2, Low: 1 };
          return (priorityOrder[b.priority] || 0) - (priorityOrder[a.priority] || 0);
        default:
          return 0;
      }
    });

    return filtered;
  }, [tasks, searchTerm, statusFilter, categoryFilter, sortBy]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-4xl font-bold text-[hsl(var(--color-text))] mb-2">All Tasks</h1>
        <p className="text-[hsl(var(--color-text-muted))]">Manage and organize all your tasks</p>
      </div>

      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <div className="bg-[hsl(var(--color-surface))] rounded-2xl p-6 border border-[hsl(var(--color-border))]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label htmlFor="statusFilter" className="block text-sm font-semibold text-[hsl(var(--color-text))] mb-2">
              Filter by Status
            </label>
            <select
              id="statusFilter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-4 py-3 bg-[hsl(var(--color-surface-alt))] border border-[hsl(var(--color-border))] rounded-xl text-[hsl(var(--color-text))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--color-primary))] focus:border-[hsl(var(--color-primary))] cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="To-Do">To-Do</option>
              <option value="In-Progress">In-Progress</option>
              <option value="Done">Done</option>
            </select>
          </div>

          <div>
            <label htmlFor="categoryFilter" className="block text-sm font-semibold text-[hsl(var(--color-text))] mb-2">
              Filter by Category
            </label>
            <select
              id="categoryFilter"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-4 py-3 bg-[hsl(var(--color-surface-alt))] border border-[hsl(var(--color-border))] rounded-xl text-[hsl(var(--color-text))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--color-primary))] focus:border-[hsl(var(--color-primary))] cursor-pointer"
            >
              <option value="All">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sortBy" className="block text-sm font-semibold text-[hsl(var(--color-text))] mb-2">
              Sort By
            </label>
            <select
              id="sortBy"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-4 py-3 bg-[hsl(var(--color-surface-alt))] border border-[hsl(var(--color-border))] rounded-xl text-[hsl(var(--color-text))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--color-primary))] focus:border-[hsl(var(--color-primary))] cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="title">Title (A-Z)</option>
              <option value="priority">Priority</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-[hsl(var(--color-text-muted))]">
          Showing <span className="font-semibold text-[hsl(var(--color-text))]">{filteredTasks.length}</span> of{' '}
          <span className="font-semibold text-[hsl(var(--color-text))]">{tasks.length}</span> tasks
        </p>
      </div>

      <TaskList
        tasks={filteredTasks}
        emptyMessage="No tasks match your filters. Try adjusting your search or filters."
      />
    </div>
  );
};

export default Tasks;

