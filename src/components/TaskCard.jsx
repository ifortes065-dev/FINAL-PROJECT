import { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { useNotification } from '../context/NotificationContext';
import Modal from './Modal';

const TaskCard = ({ task }) => {
  const { updateTask, deleteTask } = useTasks();
  const { showNotification } = useNotification();
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const getStatusStyles = (status) => {
    switch (status) {
      case 'To-Do':
        return {
          bg: 'bg-[hsl(var(--color-info))]/10',
          text: 'text-[hsl(var(--color-info))]',
          border: 'border-[hsl(var(--color-info))]/20'
        };
      case 'In-Progress':
        return {
          bg: 'bg-[hsl(var(--color-warning))]/10',
          text: 'text-[hsl(var(--color-warning))]',
          border: 'border-[hsl(var(--color-warning))]/20'
        };
      case 'Done':
        return {
          bg: 'bg-[hsl(var(--color-success))]/10',
          text: 'text-[hsl(var(--color-success))]',
          border: 'border-[hsl(var(--color-success))]/20'
        };
      default:
        return {
          bg: 'bg-gray-500/10',
          text: 'text-gray-500',
          border: 'border-gray-500/20'
        };
    }
  };

  const getPriorityStyles = (priority) => {
    switch (priority) {
      case 'High':
        return {
          bg: 'bg-[hsl(var(--color-error))]/10',
          text: 'text-[hsl(var(--color-error))]'
        };
      case 'Medium':
        return {
          bg: 'bg-[hsl(var(--color-warning))]/10',
          text: 'text-[hsl(var(--color-warning))]'
        };
      case 'Low':
        return {
          bg: 'bg-[hsl(var(--color-info))]/10',
          text: 'text-[hsl(var(--color-info))]'
        };
      default:
        return {
          bg: 'bg-gray-500/10',
          text: 'text-gray-500'
        };
    }
  };

  const handleStatusChange = (newStatus) => {
    updateTask(task.id, { status: newStatus });
    showNotification(`Task status updated to ${newStatus}!`, 'success');
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id);
      showNotification('Task deleted successfully!', 'success');
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setShowModal(true);
  };

  const statusStyles = getStatusStyles(task.status);
  const priorityStyles = getPriorityStyles(task.priority);

  return (
    <>
      <div className="bg-[hsl(var(--color-surface))] rounded-2xl p-6 border border-[hsl(var(--color-border))] hover:border-[hsl(var(--color-primary))]/30 hover:shadow-lg transition-all group">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-6 h-6 rounded-full border-2 flex-shrink-0 mt-1 ${
            task.status === 'Done'
              ? 'bg-[hsl(var(--color-success))] border-[hsl(var(--color-success))]'
              : 'border-[hsl(var(--color-border))]'
          } flex items-center justify-center`}>
            {task.status === 'Done' && (
              <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handleEdit}
              className="p-2 rounded-lg hover:bg-[hsl(var(--color-surface-alt))] transition-colors"
              title="Edit task"
            >
              <svg className="w-4 h-4 text-[hsl(var(--color-text-muted))]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button
              onClick={handleDelete}
              className="p-2 rounded-lg hover:bg-[hsl(var(--color-error))]/10 transition-colors"
              title="Delete task"
            >
              <svg className="w-4 h-4 text-[hsl(var(--color-error))]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>

        <h3 className={`text-lg font-bold text-[hsl(var(--color-text))] mb-2 ${task.status === 'Done' ? 'line-through opacity-60' : ''}`}>
          {task.title}
        </h3>

        {task.description && (
          <p className={`text-sm text-[hsl(var(--color-text-muted))] mb-4 line-clamp-2 ${task.status === 'Done' ? 'line-through opacity-60' : ''}`}>
            {task.description}
          </p>
        )}

        <div className="flex flex-wrap gap-2 mb-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyles.bg} ${statusStyles.text} ${statusStyles.border} border`}>
            {task.status}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${priorityStyles.bg} ${priorityStyles.text}`}>
            {task.priority}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[hsl(var(--color-surface-alt))] text-[hsl(var(--color-text-muted))]">
            {task.category}
          </span>
        </div>

        {task.dueDate && (
          <div className="flex items-center gap-2 text-xs text-[hsl(var(--color-text-muted))] mb-4">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
          </div>
        )}

        <div className="pt-4 border-t border-[hsl(var(--color-border-light))]">
          <label className="block text-xs font-medium text-[hsl(var(--color-text-muted))] mb-2">Change Status</label>
          <select
            value={task.status}
            onChange={(e) => handleStatusChange(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-[hsl(var(--color-surface-alt))] border border-[hsl(var(--color-border))] rounded-lg text-[hsl(var(--color-text))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--color-primary))] focus:border-[hsl(var(--color-primary))] cursor-pointer"
          >
            <option value="To-Do">To-Do</option>
            <option value="In-Progress">In-Progress</option>
            <option value="Done">Done</option>
          </select>
        </div>
      </div>

      {showModal && (
        <Modal
          task={task}
          isOpen={showModal}
          onClose={() => {
            setShowModal(false);
            setIsEditing(false);
          }}
          isEditing={isEditing}
        />
      )}
    </>
  );
};

export default TaskCard;

