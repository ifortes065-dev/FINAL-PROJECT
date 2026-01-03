import { useState } from 'react';
import { TaskProvider } from './context/TaskContext';
import { NotificationProvider } from './context/NotificationContext';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Home from './pages/Home';
import Tasks from './pages/Tasks';
import AddTask from './pages/AddTask';
import Categories from './pages/Categories';
import About from './pages/About';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [categoryFilter, setCategoryFilter] = useState(null);

  const navigateTo = (page, params = {}) => {
    setCurrentPage(page);
    if (params.category) {
      setCategoryFilter(params.category);
    } else {
      setCategoryFilter(null);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <Landing onNavigate={navigateTo} />;
      case 'home':
        return <Home />;
      case 'tasks':
        return <Tasks />;
      case 'add-task':
        return <AddTask onNavigate={navigateTo} />;
      case 'categories':
        return <Categories categoryFilter={categoryFilter} onNavigate={navigateTo} />;
      case 'about':
        return <About />;
      default:
        return <Landing onNavigate={navigateTo} />;
    }
  };

  if (currentPage === 'landing') {
    return (
      <NotificationProvider>
        <TaskProvider>
          {renderPage()}
        </TaskProvider>
      </NotificationProvider>
    );
  }

  return (
    <NotificationProvider>
      <TaskProvider>
        <Layout currentPage={currentPage} onNavigate={navigateTo}>
          {renderPage()}
        </Layout>
      </TaskProvider>
    </NotificationProvider>
  );
}

export default App;

