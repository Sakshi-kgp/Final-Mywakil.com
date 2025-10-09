import React from 'react';

export default function LawyerCard({ lawyer }) {
  return (
    <div className=" rounded p-4 shadow mb-4 bg-white  border-blue-600 border-2">
      <h3 className="text-xl font-bold">{lawyer.name}</h3>
      <p><strong>Specialization:</strong> {lawyer.specialization}</p>
      <p><strong>Experience:</strong> {lawyer.experience} years</p>
      <p><strong>Email:</strong> {lawyer.email}</p>
    </div>
  );
}
