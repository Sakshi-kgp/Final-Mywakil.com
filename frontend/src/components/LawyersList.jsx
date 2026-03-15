import React, { useState } from 'react';
import LawyerCard from './Lawyercard';

export default function LawyersList() {
  // You can start with some dummy data
  const [lawyers, setLawyers] = useState([
    {
      id: 1,
      name: 'John Doe',
      specialization: 'Criminal Law',
      experience: 10,
      email: 'john.doe@example.com',
    },
    {
      id: 2,
      name: 'Jane Smith',
      specialization: 'Corporate Law',
      experience: 8,
      email: 'jane.smith@example.com',
    },
     {
      id: 3,
      name: ' Kumar Abhishek',
      specialization: 'Devorce Law',
      experience: 11,
      email: 'Kumar Abhishek@example.com',
    },
    {
      id: 4,
      name: 'Ajay patel',
      specialization: 'Corporate Law',
      experience: 15,
      email: 'Ajay patel.smith@example.com',
    },
  ]);

  return (
    <div className="max-w-3xl mx-auto p-6 bg-gray-50 rounded shadow mt-10">
      <h2 className="text-2xl font-bold mb-6">Lawyers</h2>
      {lawyers.map((lawyer) => (
        <LawyerCard key={lawyer.id} lawyer={lawyer} />
      ))}
    </div>
  );
}
