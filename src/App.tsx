import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { PetProvider } from './contexts/PetContext';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import RegisterPet from './pages/RegisterPet';
import SearchPets from './pages/SearchPets';
import AdminDashboard from './pages/AdminDashboard';
import ContactPage from './pages/ContactPage';
import Footer from './components/Footer';

function App() {
  return (
    <AuthProvider>
      <PetProvider>
        <Router>
          <div className="min-h-screen bg-gray-50 flex flex-col">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/register-pet" element={<RegisterPet />} />
                <Route path="/search-pets" element={<SearchPets />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/contact" element={<ContactPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </PetProvider>
    </AuthProvider>
  );
}

export default App;