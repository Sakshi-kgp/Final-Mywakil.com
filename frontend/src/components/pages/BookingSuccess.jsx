import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function BookingSuccess() {
  const navigate = useNavigate();
  const { state } = useLocation();

  if (!state) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <h2 className="text-2xl font-bold text-gray-700 mb-4">
          No Booking Found
        </h2>
        <button
          onClick={() => navigate("/")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Go Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col justify-center items-center text-center px-4">
      <div className="bg-blue-50 border border-blue-200 rounded-2xl shadow-lg p-8 max-w-md">
        <h2 className="text-3xl font-bold text-blue-700 mb-4">
          ✅ Booking Confirmed
        </h2>
        <p className="text-gray-700 mb-2">
          <strong>Lawyer:</strong> {state.lawyer.name}
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Specialization:</strong>{" "}
          {state.lawyer.specialization.toUpperCase()}
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Client Name:</strong> {state.name}
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Date:</strong> {state.date}
        </p>
        <p className="text-gray-700 mb-4">
          <strong>Time:</strong> {state.time}
        </p>
        <p className="text-blue-700 font-semibold mb-6">
          Please check your email for further details.
        </p>

        <button
          onClick={() => navigate("/")}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default BookingSuccess;
