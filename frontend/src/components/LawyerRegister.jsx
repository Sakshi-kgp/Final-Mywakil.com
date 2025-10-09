import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
//lawyer directory
export default function LawyerRegister({ addLawyer }) {
  const [name, setName] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [experience, setExperience] = useState('');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSubmit = e => {
    e.preventDefault();
    if (!name || !specialization || !experience || !email) {
      alert('Please fill all fields');
      return;
    }
    const newLawyer = {
      id: Date.now(), // simple unique id
      name,
      specialization,
      experience: Number(experience),
      email,
    };
    addLawyer(newLawyer);
    alert('Lawyer registered successfully!');
    navigate('/lawyers');
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow mt-10">
      <h2 className="text-2xl font-bold mb-6">Lawyer Registration</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Name"
          className="w-full border px-4 py-2 rounded"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Specialization"
          className="w-full border px-4 py-2 rounded"
          value={specialization}
          onChange={e => setSpecialization(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Experience (years)"
          className="w-full border px-4 py-2 rounded"
          value={experience}
          onChange={e => setExperience(e.target.value)}
          required
          min="0"
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full border px-4 py-2 rounded"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-800 transition"
        >
          Register
        </button>
      </form>
    </div>
  );
}
