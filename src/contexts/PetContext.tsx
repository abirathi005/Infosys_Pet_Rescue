import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Pet {
  id: string;
  type: 'lost' | 'found';
  name: string;
  breed: string;
  color: string;
  location: string;
  description: string;
  imageUrl: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  status: 'pending' | 'approved' | 'rejected' | 'reunited';
  dateReported: string;
  userId: string;
}

interface PetContextType {
  pets: Pet[];
  addPet: (pet: Omit<Pet, 'id' | 'dateReported'>) => void;
  updatePetStatus: (id: string, status: Pet['status']) => void;
  searchPets: (filters: {
    type?: string;
    breed?: string;
    color?: string;
    location?: string;
  }) => Pet[];
}

const PetContext = createContext<PetContextType | undefined>(undefined);

export const usePets = () => {
  const context = useContext(PetContext);
  if (context === undefined) {
    throw new Error('usePets must be used within a PetProvider');
  }
  return context;
};

interface PetProviderProps {
  children: ReactNode;
}

export const PetProvider: React.FC<PetProviderProps> = ({ children }) => {
  const [pets, setPets] = useState<Pet[]>([
    {
      id: '1',
      type: 'lost',
      name: 'Buddy',
      breed: 'Golden Retriever',
      color: 'Golden',
      location: 'Karur',
      description: 'Friendly golden retriever, responds to Buddy. Last seen near the park.',
      imageUrl: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg',
      contactName: 'John Doe',
      contactPhone: '9876543210',
      contactEmail: 'john@example.com',
      status: 'approved',
      dateReported: '2024-01-15',
      userId: '2'
    },
    {
      id: '2',
      type: 'found',
      name: 'Unknown',
      breed: 'Persian Cat',
      color: 'White',
      location: 'Karur',
      description: 'Beautiful white Persian cat found near the market. Very friendly.',
      imageUrl: 'https://images.pexels.com/photos/416160/pexels-photo-416160.jpeg',
      contactName: 'Jane Smith',
      contactPhone: '9876543211',
      contactEmail: 'jane@example.com',
      status: 'approved',
      dateReported: '2024-01-16',
      userId: '2'
    }
  ]);

  const addPet = (petData: Omit<Pet, 'id' | 'dateReported'>) => {
    const newPet: Pet = {
      ...petData,
      id: Date.now().toString(),
      dateReported: new Date().toISOString().split('T')[0]
    };
    setPets(prev => [...prev, newPet]);
  };

  const updatePetStatus = (id: string, status: Pet['status']) => {
    setPets(prev => 
      prev.map(pet => 
        pet.id === id ? { ...pet, status } : pet
      )
    );
  };

  const searchPets = (filters: {
    type?: string;
    breed?: string;
    color?: string;
    location?: string;
  }) => {
    return pets.filter(pet => {
      if (filters.type && pet.type !== filters.type) return false;
      if (filters.breed && !pet.breed.toLowerCase().includes(filters.breed.toLowerCase())) return false;
      if (filters.color && !pet.color.toLowerCase().includes(filters.color.toLowerCase())) return false;
      if (filters.location && !pet.location.toLowerCase().includes(filters.location.toLowerCase())) return false;
      return pet.status === 'approved';
    });
  };

  return (
    <PetContext.Provider value={{ pets, addPet, updatePetStatus, searchPets }}>
      {children}
    </PetContext.Provider>
  );
};