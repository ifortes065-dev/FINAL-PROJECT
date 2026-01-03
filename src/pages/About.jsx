const About = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h1 className="text-4xl font-bold text-[hsl(var(--color-text))] mb-2">About TaskFlow</h1>
        <p className="text-[hsl(var(--color-text-muted))] text-lg">Your personal productivity companion</p>
      </div>

      <div className="bg-[hsl(var(--color-surface))] rounded-2xl p-8 border border-[hsl(var(--color-border))]">
        <h2 className="text-2xl font-bold text-[hsl(var(--color-text))] mb-4">What is TaskFlow?</h2>
        <p className="text-[hsl(var(--color-text-muted))] mb-4 leading-relaxed">
          TaskFlow is a modern, intuitive task management application designed to help you stay
          organized and boost your productivity. Built with React, TailwindCSS, and Vite, it provides
          a clean and responsive interface for managing your daily tasks.
        </p>
        <p className="text-[hsl(var(--color-text-muted))] leading-relaxed">
          Whether you're managing work projects, personal errands, or learning goals, TaskFlow
          helps you keep track of everything in one place.
        </p>
      </div>

      <div className="bg-[hsl(var(--color-surface))] rounded-2xl p-8 border border-[hsl(var(--color-border))]">
        <h2 className="text-2xl font-bold text-[hsl(var(--color-text))] mb-6">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
              title: 'Task Management',
              description: 'Create, edit, and delete tasks with ease'
            },
            {
              icon: 'M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z',
              title: 'Categories',
              description: 'Organize tasks by categories'
            },
            {
              icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2',
              title: 'Status Tracking',
              description: 'Track tasks with To-Do, In-Progress, and Done statuses'
            },
            {
              icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
              title: 'Search & Filter',
              description: 'Quickly find tasks with search and filter options'
            },
            {
              icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
              title: 'Due Dates',
              description: 'Set and track due dates for your tasks'
            },
            {
              icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z',
              title: 'Responsive Design',
              description: 'Works seamlessly on desktop, tablet, and mobile'
            }
          ].map((feature, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-[hsl(var(--color-primary))]/10 flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-[hsl(var(--color-primary))]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={feature.icon} />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-[hsl(var(--color-text))] mb-1">{feature.title}</h3>
                <p className="text-sm text-[hsl(var(--color-text-muted))]">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[hsl(var(--color-surface))] rounded-2xl p-8 border border-[hsl(var(--color-border))]">
        <h2 className="text-2xl font-bold text-[hsl(var(--color-text))] mb-6">Technology Stack</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'React', desc: 'UI Library' },
            { name: 'Vite', desc: 'Build Tool' },
            { name: 'TailwindCSS', desc: 'Styling' }
           
          ].map((tech, i) => (
            <div key={i} className="text-center p-6 bg-[hsl(var(--color-surface-alt))] rounded-xl border border-[hsl(var(--color-border-light))]">
              <p className="font-bold text-[hsl(var(--color-text))]">{tech.name}</p>
              <p className="text-sm text-[hsl(var(--color-text-muted))]">{tech.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-[hsl(var(--color-primary))] to-[hsl(var(--color-accent))] rounded-2xl p-8 text-center text-white">
        <h2 className="text-2xl font-bold mb-2">Get Started</h2>
        <p className="text-white/90 mb-6">Start managing your tasks today!</p>
        <button
          onClick={() => onNavigate('add-task')}
          className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[hsl(var(--color-primary))] rounded-xl hover:bg-white/90 transition-colors font-semibold shadow-lg hover:shadow-xl"
        >
          Create Your First Task
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default About;

