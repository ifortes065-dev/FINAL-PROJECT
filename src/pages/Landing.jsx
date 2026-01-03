const Landing = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[hsl(var(--color-background))] via-[hsl(var(--color-surface-alt))] to-[hsl(var(--color-background))] flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <div className="animate-fade-in">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[hsl(var(--color-primary))] to-[hsl(var(--color-accent))] flex items-center justify-center mx-auto mb-8 shadow-xl">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold text-[hsl(var(--color-text))] mb-4 tracking-tight">
            TaskFlow
          </h1>
          
          <p className="text-xl text-[hsl(var(--color-text-muted))] mb-8 max-w-2xl mx-auto leading-relaxed">
            Organize your tasks, simplify your life
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2 px-8 py-4 bg-[hsl(var(--color-primary))] text-white rounded-xl hover:bg-[hsl(var(--color-primary-hover))] transition-all font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Get Started
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            <button
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-2 px-8 py-4 bg-[hsl(var(--color-surface))] text-[hsl(var(--color-text))] rounded-xl hover:bg-[hsl(var(--color-surface-alt))] transition-all font-semibold border-2 border-[hsl(var(--color-border))]"
            >
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;

