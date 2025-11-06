import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Lawyers from "../data/Lawyers";

function LawyerProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: "", date: "", time: "" });

  const lawyer = Lawyers.find((l) => l.id === parseInt(id));

  if (!lawyer)
    return (
      <div className="text-center mt-20 text-gray-600">Lawyer not found.</div>
    );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/booking-success", {
      state: { lawyer, ...form },
    });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center py-10 px-4 text-[#0B132B]">
      <div className="max-w-md w-full bg-white shadow-lg rounded-2xl p-6 border border-blue-100">
        <button
          onClick={() => navigate(-1)}
          className="text-sm text-blue-600 hover:underline mb-4"
        >
          ← Back to Lawyers
        </button>

        <div className="flex flex-col items-center text-center">
          <img
            src={lawyer.photo}
            alt={lawyer.name}
            className="w-28 h-28 rounded-full mb-4"
          />
          <h2 className="text-2xl font-semibold text-blue-700 mb-1">
            {lawyer.name}
          </h2>
          <p className="text-gray-600 mb-1 capitalize">
            {lawyer.specialization} Lawyer
          </p>
          <p className="text-gray-500 text-sm mb-3">
            {lawyer.experience} | {lawyer.rating}
          </p>
          <p className="text-gray-600 text-sm mb-4">{lawyer.about}</p>
          <p className="text-sm text-gray-700 mb-4">
            <strong>Consultation Fee:</strong> {lawyer.fees}
          </p>

          <button
            onClick={() => setShowModal(true)}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Book Consultation Now
          </button>
        </div>
      </div>

      {/* Booking Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl shadow-lg w-11/12 max-w-md p-6 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-2 right-4 text-gray-500 hover:text-red-600 text-lg"
            >
              ✕
            </button>
            <h3 className="text-xl font-bold text-blue-700 mb-4 text-center">
              Book Consultation
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full border border-blue-200 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Choose Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                  className="w-full border border-blue-200 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Choose Time
                </label>
                <input
                  type="time"
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  required
                  className="w-full border border-blue-200 rounded-lg p-2 mt-1 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Confirm Booking
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default LawyerProfile;
