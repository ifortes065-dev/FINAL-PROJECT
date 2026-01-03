import { useMemo } from 'react';
import { useTasks } from '../context/TaskContext';
import TaskList from '../components/TaskList';

const Categories = ({ categoryFilter, onNavigate }) => {
  const { tasks, getTasksByCategory, getCategories } = useTasks();
  const categories = getCategories();

  const categoryStats = useMemo(() => {
    return categories.map(category => {
      const categoryTasks = getTasksByCategory(category);
      return {
        name: category,
        total: categoryTasks.length,
        todo: categoryTasks.filter(t => t.status === 'To-Do').length,
        inProgress: categoryTasks.filter(t => t.status === 'In-Progress').length,
        done: categoryTasks.filter(t => t.status === 'Done').length
      };
    });
  }, [categories, tasks]);

  const displayedTasks = categoryFilter
    ? getTasksByCategory(categoryFilter)
    : [];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-4xl font-bold text-[hsl(var(--color-text))] mb-2">Categories</h1>
        <p className="text-[hsl(var(--color-text-muted))]">Organize your tasks by category</p>
      </div>

      {categoryFilter ? (
        <div>
          <div className="mb-6">
            <button
              onClick={() => onNavigate('categories')}
              className="inline-flex items-center gap-2 text-[hsl(var(--color-primary))] hover:text-[hsl(var(--color-primary-hover))] font-medium transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Categories
            </button>
            <h2 className="text-2xl font-bold text-[hsl(var(--color-text))] mt-4">
              Tasks in "{categoryFilter}"
            </h2>
          </div>
          <TaskList
            tasks={displayedTasks}
            emptyMessage={`No tasks found in ${categoryFilter} category`}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryStats.length > 0 ? (
            categoryStats.map((stat) => (
              <button
                key={stat.name}
                onClick={() => onNavigate('categories', { category: stat.name })}
                className="bg-[hsl(var(--color-surface))] rounded-2xl p-6 border border-[hsl(var(--color-border))] hover:border-[hsl(var(--color-primary))]/30 hover:shadow-lg transition-all group text-left w-full"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[hsl(var(--color-accent))]/10 flex items-center justify-center group-hover:bg-[hsl(var(--color-accent))]/20 transition-colors">
                    <svg className="w-6 h-6 text-[hsl(var(--color-accent))]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                    </svg>
                  </div>
                  <span className="px-3 py-1 bg-[hsl(var(--color-accent))]/10 text-[hsl(var(--color-accent))] rounded-full text-sm font-semibold">
                    {stat.total} tasks
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[hsl(var(--color-text))] mb-6">{stat.name}</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[hsl(var(--color-text-muted))]">To-Do</span>
                    <span className="text-sm font-semibold text-[hsl(var(--color-info))]">{stat.todo}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[hsl(var(--color-text-muted))]">In Progress</span>
                    <span className="text-sm font-semibold text-[hsl(var(--color-warning))]">{stat.inProgress}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-[hsl(var(--color-text-muted))]">Done</span>
                    <span className="text-sm font-semibold text-[hsl(var(--color-success))]">{stat.done}</span>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-[hsl(var(--color-border-light))]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-[hsl(var(--color-text))]">Progress</span>
                    <span className="text-sm font-semibold text-[hsl(var(--color-primary))]">
                      {stat.total > 0 ? Math.round((stat.done / stat.total) * 100) : 0}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[hsl(var(--color-surface-alt))] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[hsl(var(--color-primary))] to-[hsl(var(--color-accent))] rounded-full transition-all"
                      style={{ width: `${stat.total > 0 ? (stat.done / stat.total) * 100 : 0}%` }}
                    ></div>
                  </div>
                </div>
              </button>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[hsl(var(--color-surface-alt))] flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-[hsl(var(--color-text-muted))]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-[hsl(var(--color-text))] mb-2">No categories yet</h3>
              <p className="text-[hsl(var(--color-text-muted))]">Create tasks to see categories here</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Categories;

