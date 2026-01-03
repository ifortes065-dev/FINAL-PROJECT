import TaskCard from './TaskCard';

const TaskList = ({ tasks, emptyMessage = 'No tasks found' }) => {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-20 h-20 rounded-full bg-[hsl(var(--color-surface-alt))] flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-10 h-10 text-[hsl(var(--color-text-muted))]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-[hsl(var(--color-text))] mb-2">No tasks found</h3>
        <p className="text-[hsl(var(--color-text-muted))]">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
};

export default TaskList;

