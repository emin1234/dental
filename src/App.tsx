import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './router';
import { Navbar, Footer } from './components/feature';
import ScrollToTop from './components/feature/scrollToTop';

function App() {
  return (
    <BrowserRouter basename={__BASE_PATH__}>
      <div className="min-h-screen flex flex-col bg-background">
        <Navbar />
        <ScrollToTop />
        <main className="flex-1">
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
