import React from 'react';
import { Pet } from '../contexts/PetContext';
import { MapPin, Calendar, Phone, Mail, User, CheckCircle, XCircle, Heart } from 'lucide-react';

interface PetCardProps {
  pet: Pet;
  showActions?: boolean;
  onStatusUpdate?: (petId: string, status: 'approved' | 'rejected' | 'reunited') => void;
}

const PetCard: React.FC<PetCardProps> = ({ pet, showActions = false, onStatusUpdate }) => {
  const getStatusBadge = (status: Pet['status']) => {
    const badges = {
      pending: { color: 'bg-orange-100 text-orange-800', text: 'Pending Review' },
      approved: { color: 'bg-green-100 text-green-800', text: 'Approved' },
      rejected: { color: 'bg-red-100 text-red-800', text: 'Rejected' },
      reunited: { color: 'bg-pink-100 text-pink-800', text: 'Reunited!' }
    };
    return badges[status];
  };

  const getTypeBadge = (type: Pet['type']) => {
    return type === 'lost' 
      ? { color: 'bg-red-100 text-red-800', text: 'Lost Pet' }
      : { color: 'bg-teal-100 text-teal-800', text: 'Found Pet' };
  };

  const statusBadge = getStatusBadge(pet.status);
  const typeBadge = getTypeBadge(pet.type);

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden">
      {/* Pet Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={pet.imageUrl || 'https://images.pexels.com/photos/1851164/pexels-photo-1851164.jpeg'}
          alt={pet.name || 'Pet photo'}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${typeBadge.color}`}>
            {typeBadge.text}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusBadge.color}`}>
            {statusBadge.text}
          </span>
        </div>
      </div>

      {/* Pet Details */}
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            {pet.name || 'Unknown Name'}
          </h3>
          <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
            <div><strong>Breed:</strong> {pet.breed}</div>
            <div><strong>Color:</strong> {pet.color}</div>
          </div>
        </div>

        <p className="text-gray-700 mb-4 text-sm leading-relaxed">
          {pet.description}
        </p>

        {/* Location and Date */}
        <div className="flex items-center text-sm text-gray-600 mb-4 space-x-4">
          <div className="flex items-center">
            <MapPin className="h-4 w-4 mr-1" />
            {pet.location}
          </div>
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-1" />
            {new Date(pet.dateReported).toLocaleDateString()}
          </div>
        </div>

        {/* Contact Information */}
        <div className="border-t pt-4 space-y-2">
          <div className="flex items-center text-sm text-gray-600">
            <User className="h-4 w-4 mr-2" />
            <span>{pet.contactName}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Phone className="h-4 w-4 mr-2" />
            <span>{pet.contactPhone}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Mail className="h-4 w-4 mr-2" />
            <span className="truncate">{pet.contactEmail}</span>
          </div>
        </div>

        {/* Admin Actions */}
        {showActions && pet.status === 'pending' && onStatusUpdate && (
          <div className="border-t pt-4 mt-4">
            <div className="flex space-x-2">
              <button
                onClick={() => onStatusUpdate(pet.id, 'approved')}
                className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors duration-200 flex items-center justify-center"
              >
                <CheckCircle className="h-4 w-4 mr-1" />
                Approve
              </button>
              <button
                onClick={() => onStatusUpdate(pet.id, 'rejected')}
                className="flex-1 bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors duration-200 flex items-center justify-center"
              >
                <XCircle className="h-4 w-4 mr-1" />
                Reject
              </button>
            </div>
            {pet.status === 'approved' && (
              <button
                onClick={() => onStatusUpdate(pet.id, 'reunited')}
                className="w-full mt-2 bg-pink-600 text-white py-2 px-4 rounded-md hover:bg-pink-700 transition-colors duration-200 flex items-center justify-center"
              >
                <Heart className="h-4 w-4 mr-1" />
                Mark as Reunited
              </button>
            )}
          </div>
        )}

        {/* Contact Button for Regular Users */}
        {!showActions && pet.status === 'approved' && (
          <div className="border-t pt-4 mt-4">
            <a
              href={`tel:${pet.contactPhone}`}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center font-medium"
            >
              <Phone className="h-4 w-4 mr-2" />
              Contact Owner
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default PetCard;