import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AdminProvider } from './context/AdminContext';
import LandingPage from './pages/LandingPage';
import AdminPortal from './pages/AdminPortal';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  return (
    <AdminProvider>
      <Router>
        <div className="min-h-screen bg-background text-body font-outfit selection:bg-primary/20">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/admin" element={<AdminPortal />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AdminProvider>
  );
}

export default App;
