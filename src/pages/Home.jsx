import { useTasks } from '../context/TaskContext';

const Home = ({ onNavigate }) => {
  const { tasks, getTasksByStatus } = useTasks();
  const todoTasks = getTasksByStatus('To-Do');
  const inProgressTasks = getTasksByStatus('In-Progress');
  const doneTasks = getTasksByStatus('Done');

  const stats = [
    { name: 'Total Tasks', value: tasks.length, icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2', color: 'primary' },
    { name: 'To-Do', value: todoTasks.length, icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', color: 'info' },
    { name: 'In-Progress', value: inProgressTasks.length, icon: 'M13 10V3L4 14h7v7l9-11h-7z', color: 'warning' },
    { name: 'Done', value: doneTasks.length, icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', color: 'success' }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-4xl font-bold text-[hsl(var(--color-text))] mb-2">Welcome back!</h1>
        <p className="text-[hsl(var(--color-text-muted))] text-lg">Here's what's happening with your tasks today</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="bg-[hsl(var(--color-surface))] rounded-2xl p-6 border border-[hsl(var(--color-border))] hover:border-[hsl(var(--color-primary))]/30 hover:shadow-lg transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-[hsl(var(--color-${stat.color}))]/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-[hsl(var(--color-${stat.color}))]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={stat.icon} />
                </svg>
              </div>
            </div>
            <p className="text-sm font-medium text-[hsl(var(--color-text-muted))] mb-1">{stat.name}</p>
            <p className="text-3xl font-bold text-[hsl(var(--color-text))]">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[hsl(var(--color-surface))] rounded-2xl p-6 border border-[hsl(var(--color-border))]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[hsl(var(--color-text))]">Quick Actions</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <button
                onClick={() => onNavigate('add-task')}
                className="flex flex-col items-center justify-center gap-3 p-6 bg-[hsl(var(--color-surface-alt))] rounded-xl hover:bg-[hsl(var(--color-primary))]/10 hover:border-[hsl(var(--color-primary))]/30 border-2 border-transparent transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[hsl(var(--color-primary))] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <span className="font-semibold text-[hsl(var(--color-text))]">Add Task</span>
              </button>
              <button
                onClick={() => onNavigate('tasks')}
                className="flex flex-col items-center justify-center gap-3 p-6 bg-[hsl(var(--color-surface-alt))] rounded-xl hover:bg-[hsl(var(--color-primary))]/10 hover:border-[hsl(var(--color-primary))]/30 border-2 border-transparent transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[hsl(var(--color-info))] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </div>
                <span className="font-semibold text-[hsl(var(--color-text))]">View All</span>
              </button>
              <button
                onClick={() => onNavigate('categories')}
                className="flex flex-col items-center justify-center gap-3 p-6 bg-[hsl(var(--color-surface-alt))] rounded-xl hover:bg-[hsl(var(--color-primary))]/10 hover:border-[hsl(var(--color-primary))]/30 border-2 border-transparent transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[hsl(var(--color-accent))] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                </div>
                <span className="font-semibold text-[hsl(var(--color-text))]">Categories</span>
              </button>
            </div>
          </div>

          <div className="bg-[hsl(var(--color-surface))] rounded-2xl p-6 border border-[hsl(var(--color-border))]">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-[hsl(var(--color-text))]">Recent Tasks</h2>
              <button
                onClick={() => onNavigate('tasks')}
                className="text-sm font-medium text-[hsl(var(--color-primary))] hover:text-[hsl(var(--color-primary-hover))] transition-colors"
              >
                View all →
              </button>
            </div>
            {tasks.length > 0 ? (
              <div className="space-y-3">
                {tasks.slice(0, 5).map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center gap-4 p-4 bg-[hsl(var(--color-surface-alt))] rounded-xl hover:bg-[hsl(var(--color-primary))]/5 transition-all"
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 ${
                      task.status === 'Done'
                        ? 'bg-[hsl(var(--color-success))] border-[hsl(var(--color-success))]'
                        : 'border-[hsl(var(--color-border))]'
                    } flex items-center justify-center`}>
                      {task.status === 'Done' && (
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-[hsl(var(--color-text))] truncate">{task.title}</h3>
                      <p className="text-sm text-[hsl(var(--color-text-muted))]">{task.category}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                      task.status === 'To-Do' ? 'bg-[hsl(var(--color-info))]/10 text-[hsl(var(--color-info))]' :
                      task.status === 'In-Progress' ? 'bg-[hsl(var(--color-warning))]/10 text-[hsl(var(--color-warning))]' :
                      'bg-[hsl(var(--color-success))]/10 text-[hsl(var(--color-success))]'
                    }`}>
                      {task.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-[hsl(var(--color-surface-alt))] flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-[hsl(var(--color-text-muted))]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-[hsl(var(--color-text))] mb-2">No tasks yet</h3>
                <p className="text-[hsl(var(--color-text-muted))] mb-4">Create your first task to get started</p>
                <button
                  onClick={() => onNavigate('add-task')}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[hsl(var(--color-primary))] text-white rounded-lg hover:bg-[hsl(var(--color-primary-hover))] transition-colors font-medium"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                  Create Task
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[hsl(var(--color-surface))] rounded-2xl p-6 border border-[hsl(var(--color-border))]">
            <h2 className="text-xl font-bold text-[hsl(var(--color-text))] mb-6">Task Overview</h2>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-[hsl(var(--color-text))]">To-Do</span>
                  <span className="text-sm font-semibold text-[hsl(var(--color-info))]">{todoTasks.length}</span>
                </div>
                <div className="w-full h-2 bg-[hsl(var(--color-surface-alt))] rounded-full overflow-hidden">
                  <div className="h-full bg-[hsl(var(--color-info))] rounded-full transition-all" style={{ width: `${tasks.length > 0 ? (todoTasks.length / tasks.length) * 100 : 0}%` }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-[hsl(var(--color-text))]">In Progress</span>
                  <span className="text-sm font-semibold text-[hsl(var(--color-warning))]">{inProgressTasks.length}</span>
                </div>
                <div className="w-full h-2 bg-[hsl(var(--color-surface-alt))] rounded-full overflow-hidden">
                  <div className="h-full bg-[hsl(var(--color-warning))] rounded-full transition-all" style={{ width: `${tasks.length > 0 ? (inProgressTasks.length / tasks.length) * 100 : 0}%` }}></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-[hsl(var(--color-text))]">Done</span>
                  <span className="text-sm font-semibold text-[hsl(var(--color-success))]">{doneTasks.length}</span>
                </div>
                <div className="w-full h-2 bg-[hsl(var(--color-surface-alt))] rounded-full overflow-hidden">
                  <div className="h-full bg-[hsl(var(--color-success))] rounded-full transition-all" style={{ width: `${tasks.length > 0 ? (doneTasks.length / tasks.length) * 100 : 0}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[hsl(var(--color-primary))] to-[hsl(var(--color-accent))] rounded-2xl p-6 text-white">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold mb-2">Stay Productive</h3>
            <p className="text-white/90 text-sm mb-4">Keep track of your tasks and boost your productivity with TaskFlow.</p>
            <button
              onClick={() => onNavigate('add-task')}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white text-[hsl(var(--color-primary))] rounded-lg hover:bg-white/90 transition-colors font-semibold text-sm"
            >
              Add New Task
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

