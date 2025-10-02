import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { usePets } from '../contexts/PetContext';
import { Link } from 'react-router-dom';
import { PlusCircle, Search, Heart, Clock, CheckCircle, XCircle } from 'lucide-react';
import PetCard from '../components/PetCard';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { pets } = usePets();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Please log in to access your dashboard</h2>
          <Link to="/login" className="text-blue-600 hover:text-blue-500 mt-4 inline-block">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  const userPets = pets.filter(pet => pet.userId === user.id);
  const stats = {
    total: userPets.length,
    pending: userPets.filter(pet => pet.status === 'pending').length,
    approved: userPets.filter(pet => pet.status === 'approved').length,
    reunited: userPets.filter(pet => pet.status === 'reunited').length
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user.name}!</h1>
          <p className="text-gray-600 mt-2">Manage your pet reports and help reunite families with their beloved pets.</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Link
            to="/register-pet"
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            <div className="flex items-center">
              <PlusCircle className="h-8 w-8 mr-4 group-hover:scale-110 transition-transform duration-200" />
              <div>
                <h3 className="text-xl font-semibold">Report a Pet</h3>
                <p className="text-blue-100">Register a lost or found pet</p>
              </div>
            </div>
          </Link>

          <Link
            to="/search-pets"
            className="bg-gradient-to-r from-teal-600 to-teal-700 text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            <div className="flex items-center">
              <Search className="h-8 w-8 mr-4 group-hover:scale-110 transition-transform duration-200" />
              <div>
                <h3 className="text-xl font-semibold">Search Pets</h3>
                <p className="text-teal-100">Find your missing pet</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center">
              <Heart className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
                <p className="text-gray-600 text-sm">Total Reports</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center">
              <Clock className="h-8 w-8 text-orange-600 mr-3" />
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
                <p className="text-gray-600 text-sm">Pending</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center">
              <CheckCircle className="h-8 w-8 text-green-600 mr-3" />
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.approved}</p>
                <p className="text-gray-600 text-sm">Approved</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex items-center">
              <Heart className="h-8 w-8 text-pink-600 mr-3" />
              <div>
                <p className="text-2xl font-bold text-gray-900">{stats.reunited}</p>
                <p className="text-gray-600 text-sm">Reunited</p>
              </div>
            </div>
          </div>
        </div>

        {/* Your Pet Reports */}
        <div className="bg-white rounded-xl shadow-md">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Your Pet Reports</h2>
            <p className="text-gray-600 mt-1">Manage and track your submitted pet reports</p>
          </div>

          <div className="p-6">
            {userPets.length === 0 ? (
              <div className="text-center py-12">
                <Heart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No pet reports yet</h3>
                <p className="text-gray-600 mb-6">Start by reporting a lost or found pet to help reunite families.</p>
                <Link
                  to="/register-pet"
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200"
                >
                  Report Your First Pet
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {userPets.map((pet) => (
                  <PetCard key={pet.id} pet={pet} showActions={false} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;