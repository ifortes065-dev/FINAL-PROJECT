import { useNotification } from '../context/NotificationContext';

const Toast = ({ notification }) => {
  const { removeNotification } = useNotification();

  const getIcon = () => {
    switch (notification.type) {
      case 'success':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'error':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'warning':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        );
      case 'info':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      default:
        return null;
    }
  };

  const getStyles = () => {
    switch (notification.type) {
      case 'success':
        return 'bg-[hsl(var(--color-surface))] border-l-4 border-[hsl(var(--color-success))] text-[hsl(var(--color-text))]';
      case 'error':
        return 'bg-[hsl(var(--color-surface))] border-l-4 border-[hsl(var(--color-error))] text-[hsl(var(--color-text))]';
      case 'warning':
        return 'bg-[hsl(var(--color-surface))] border-l-4 border-[hsl(var(--color-warning))] text-[hsl(var(--color-text))]';
      case 'info':
        return 'bg-[hsl(var(--color-surface))] border-l-4 border-[hsl(var(--color-info))] text-[hsl(var(--color-text))]';
      default:
        return 'bg-[hsl(var(--color-surface))] border-l-4 border-[hsl(var(--color-border))] text-[hsl(var(--color-text))]';
    }
  };

  return (
    <div
      className={`${getStyles()} rounded-lg shadow-lg p-4 mb-3 flex items-center gap-3 animate-slide-in-right w-full border border-[hsl(var(--color-border-light))]`}
      role="alert"
    >
      <div className="flex-shrink-0">
        {getIcon()}
      </div>
      <div className="flex-1">
        <p className="font-medium text-sm">{notification.message}</p>
      </div>
      <button
        onClick={() => removeNotification(notification.id)}
        className="flex-shrink-0 text-[hsl(var(--color-text-muted))] hover:text-[hsl(var(--color-text))] transition-colors"
        aria-label="Close notification"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

export const ToastContainer = () => {
  const { notifications } = useNotification();

  if (notifications.length === 0) return null;

  return (
    <div className="fixed top-20 right-4 z-50 space-y-2 max-w-sm w-full px-4 md:px-0">
      {notifications.map((notification) => (
        <Toast key={notification.id} notification={notification} />
      ))}
    </div>
  );
};

