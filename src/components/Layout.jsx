import { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { ToastContainer } from './Toast';

const Layout = ({ children, currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { tasks, getCategories, getTasksByStatus } = useTasks();

  const categories = getCategories();
  const todoCount = getTasksByStatus('To-Do').length;
  const inProgressCount = getTasksByStatus('In-Progress').length;
  const doneCount = getTasksByStatus('Done').length;

  const navItems = [
    { id: 'home', label: 'Dashboard', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' },
    { id: 'tasks', label: 'All Tasks', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' },
    { id: 'add-task', label: 'New Task', icon: 'M12 4v16m8-8H4' },
    { id: 'categories', label: 'Categories', icon: 'M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z' },
    { id: 'about', label: 'About', icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
  ];

  const isActive = (id) => {
    if (id === 'home') {
      return currentPage === 'home' || currentPage === 'tasks';
    }
    return currentPage === id;
  };

  const handleNavClick = (id) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[hsl(var(--color-background))]">
      <div className="flex">
        <aside className="hidden lg:flex flex-col w-72 bg-[hsl(var(--color-surface))] border-r border-[hsl(var(--color-border))] h-screen sticky top-0">
          <div className="p-6 border-b border-[hsl(var(--color-border-light))]">
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[hsl(var(--color-primary))] to-[hsl(var(--color-primary-hover))] flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-[hsl(var(--color-text))]">TaskFlow</h1>
                <p className="text-xs text-[hsl(var(--color-text-muted))]">Organize your work</p>
              </div>
            </button>
          </div>

          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive(item.id)
                    ? 'bg-[hsl(var(--color-primary))] text-white shadow-md'
                    : 'text-[hsl(var(--color-text-muted))] hover:bg-[hsl(var(--color-surface-alt))] hover:text-[hsl(var(--color-text))]'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                </svg>
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-[hsl(var(--color-border-light))]">
            <h3 className="text-xs font-semibold text-[hsl(var(--color-text-muted))] uppercase tracking-wider mb-3 px-2">Quick Stats</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[hsl(var(--color-surface-alt))]">
                <span className="text-sm text-[hsl(var(--color-text))]">To-Do</span>
                <span className="text-sm font-semibold text-[hsl(var(--color-info))]">{todoCount}</span>
              </div>
              <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[hsl(var(--color-surface-alt))]">
                <span className="text-sm text-[hsl(var(--color-text))]">In Progress</span>
                <span className="text-sm font-semibold text-[hsl(var(--color-warning))]">{inProgressCount}</span>
              </div>
              <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[hsl(var(--color-surface-alt))]">
                <span className="text-sm text-[hsl(var(--color-text))]">Done</span>
                <span className="text-sm font-semibold text-[hsl(var(--color-success))]">{doneCount}</span>
              </div>
            </div>
          </div>
        </aside>

        <div className="flex-1 flex flex-col min-h-screen">
          <header className="bg-[hsl(var(--color-surface))] border-b border-[hsl(var(--color-border))] sticky top-0 z-40">
            <div className="px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setMobileMenuOpen(true)}
                  className="lg:hidden p-2 rounded-lg hover:bg-[hsl(var(--color-surface-alt))] transition-colors"
                >
                  <svg className="w-6 h-6 text-[hsl(var(--color-text))]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
                <div className="lg:hidden">
                  <button
                    onClick={() => handleNavClick('home')}
                    className="flex items-center gap-2"
                  >
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[hsl(var(--color-primary))] to-[hsl(var(--color-primary-hover))] flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                      </svg>
                    </div>
                    <span className="text-lg font-bold text-[hsl(var(--color-text))]">TaskFlow</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleNavClick('add-task')}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[hsl(var(--color-primary))] text-white rounded-lg hover:bg-[hsl(var(--color-primary-hover))] transition-colors font-medium shadow-md hover:shadow-lg"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                  <span className="hidden sm:inline">New Task</span>
                </button>
              </div>
            </div>
          </header>

          <main className="flex-1 p-6 lg:p-8">
            {children}
          </main>

          <footer className="bg-[hsl(var(--color-surface))] border-t border-[hsl(var(--color-border))] py-4 px-6">
            <div className="text-center text-sm text-[hsl(var(--color-text-muted))]">
              © 2026 TaskFlow. Built with productivity in mind.
            </div>
          </footer>
        </div>
      </div>

      <ToastContainer />

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-72 bg-[hsl(var(--color-surface))] shadow-2xl animate-slide-in-left">
            <div className="p-6 border-b border-[hsl(var(--color-border-light))] flex items-center justify-between">
              <button
                onClick={() => handleNavClick('home')}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[hsl(var(--color-primary))] to-[hsl(var(--color-primary-hover))] flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <span className="text-xl font-bold text-[hsl(var(--color-text))]">TaskFlow</span>
              </button>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-[hsl(var(--color-surface-alt))] transition-colors"
              >
                <svg className="w-6 h-6 text-[hsl(var(--color-text))]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="p-4 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive(item.id)
                      ? 'bg-[hsl(var(--color-primary))] text-white shadow-md'
                      : 'text-[hsl(var(--color-text-muted))] hover:bg-[hsl(var(--color-surface-alt))] hover:text-[hsl(var(--color-text))]'
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                  </svg>
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
            </nav>

            <div className="p-4 border-t border-[hsl(var(--color-border-light))] mt-4">
              <h3 className="text-xs font-semibold text-[hsl(var(--color-text-muted))] uppercase tracking-wider mb-3 px-2">Quick Stats</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[hsl(var(--color-surface-alt))]">
                  <span className="text-sm text-[hsl(var(--color-text))]">To-Do</span>
                  <span className="text-sm font-semibold text-[hsl(var(--color-info))]">{todoCount}</span>
                </div>
                <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[hsl(var(--color-surface-alt))]">
                  <span className="text-sm text-[hsl(var(--color-text))]">In Progress</span>
                  <span className="text-sm font-semibold text-[hsl(var(--color-warning))]">{inProgressCount}</span>
                </div>
                <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[hsl(var(--color-surface-alt))]">
                  <span className="text-sm text-[hsl(var(--color-text))]">Done</span>
                  <span className="text-sm font-semibold text-[hsl(var(--color-success))]">{doneCount}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Layout;

