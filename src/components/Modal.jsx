import { useState, useEffect } from 'react';
import { useTasks } from '../context/TaskContext';
import { useNotification } from '../context/NotificationContext';

const Modal = ({ task, isOpen, onClose, isEditing = false }) => {
  const { addTask, updateTask } = useTasks();
  const { showNotification } = useNotification();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'To-Do',
    category: 'Work',
    priority: 'Medium',
    dueDate: ''
  });

  useEffect(() => {
    if (isEditing && task) {
      setFormData({
        title: task.title || '',
        description: task.description || '',
        status: task.status || 'To-Do',
        category: task.category || 'Work',
        priority: task.priority || 'Medium',
        dueDate: task.dueDate || ''
      });
    } else {
      setFormData({
        title: '',
        description: '',
        status: 'To-Do',
        category: 'Work',
        priority: 'Medium',
        dueDate: ''
      });
    }
  }, [task, isEditing, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing && task) {
      updateTask(task.id, formData);
      showNotification('Task updated successfully!', 'success');
    } else {
      addTask(formData);
      showNotification('Task added successfully!', 'success');
    }
    onClose();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-[hsl(var(--color-surface))] rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        <div className="sticky top-0 bg-[hsl(var(--color-surface))] border-b border-[hsl(var(--color-border))] p-6 z-10">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-[hsl(var(--color-text))]">
              {isEditing ? 'Edit Task' : 'Create New Task'}
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-[hsl(var(--color-surface-alt))] transition-colors"
            >
              <svg className="w-5 h-5 text-[hsl(var(--color-text-muted))]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-semibold text-[hsl(var(--color-text))] mb-2">
              Title <span className="text-[hsl(var(--color-error))]">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              placeholder="Enter task title"
              className="w-full px-4 py-3 bg-[hsl(var(--color-surface-alt))] border border-[hsl(var(--color-border))] rounded-xl text-[hsl(var(--color-text))] placeholder-[hsl(var(--color-text-muted))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--color-primary))] focus:border-[hsl(var(--color-primary))] transition-all"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-semibold text-[hsl(var(--color-text))] mb-2">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              placeholder="Enter task description"
              className="w-full px-4 py-3 bg-[hsl(var(--color-surface-alt))] border border-[hsl(var(--color-border))] rounded-xl text-[hsl(var(--color-text))] placeholder-[hsl(var(--color-text-muted))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--color-primary))] focus:border-[hsl(var(--color-primary))] transition-all resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="status" className="block text-sm font-semibold text-[hsl(var(--color-text))] mb-2">
                Status
              </label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[hsl(var(--color-surface-alt))] border border-[hsl(var(--color-border))] rounded-xl text-[hsl(var(--color-text))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--color-primary))] focus:border-[hsl(var(--color-primary))] cursor-pointer"
              >
                <option value="To-Do">To-Do</option>
                <option value="In-Progress">In-Progress</option>
                <option value="Done">Done</option>
              </select>
            </div>

            <div>
              <label htmlFor="category" className="block text-sm font-semibold text-[hsl(var(--color-text))] mb-2">
                Category
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[hsl(var(--color-surface-alt))] border border-[hsl(var(--color-border))] rounded-xl text-[hsl(var(--color-text))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--color-primary))] focus:border-[hsl(var(--color-primary))] cursor-pointer"
              >
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>
                <option value="Learning">Learning</option>
                <option value="Health">Health</option>
                <option value="Shopping">Shopping</option>
              </select>
            </div>

            <div>
              <label htmlFor="priority" className="block text-sm font-semibold text-[hsl(var(--color-text))] mb-2">
                Priority
              </label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[hsl(var(--color-surface-alt))] border border-[hsl(var(--color-border))] rounded-xl text-[hsl(var(--color-text))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--color-primary))] focus:border-[hsl(var(--color-primary))] cursor-pointer"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div>
              <label htmlFor="dueDate" className="block text-sm font-semibold text-[hsl(var(--color-text))] mb-2">
                Due Date
              </label>
              <input
                type="date"
                id="dueDate"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-[hsl(var(--color-surface-alt))] border border-[hsl(var(--color-border))] rounded-xl text-[hsl(var(--color-text))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--color-primary))] focus:border-[hsl(var(--color-primary))] cursor-pointer"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t border-[hsl(var(--color-border-light))]">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border-2 border-[hsl(var(--color-border))] rounded-xl text-[hsl(var(--color-text))] hover:bg-[hsl(var(--color-surface-alt))] transition-all font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-[hsl(var(--color-primary))] text-white rounded-xl hover:bg-[hsl(var(--color-primary-hover))] transition-all font-semibold shadow-lg hover:shadow-xl"
            >
              {isEditing ? 'Update Task' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Modal;

