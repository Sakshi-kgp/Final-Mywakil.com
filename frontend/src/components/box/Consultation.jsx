import React from "react";
import { useNavigate } from "react-router-dom";

function Consultation() {
  const navigate = useNavigate();
  const cases = ["Civil", "Criminal", "Matrimonial", "Consumer"];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center justify-center py-16 px-6">
      <h1 className="text-4xl font-bold text-blue-700 mb-6 text-center">
        Urgent Legal Consultation
      </h1>

      <p className="text-gray-600 mb-10 text-center max-w-2xl leading-relaxed">
        Choose the type of case you need urgent legal advice for, and we’ll show
        available lawyers instantly from <strong>MyWakil.com</strong>.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {cases.map((caseType) => (
          <button
            key={caseType}
            onClick={() => navigate(`/lawyers/${caseType.toLowerCase()}`)}
            className="bg-blue-600 text-white font-semibold py-4 px-8 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transform transition duration-300"
          >
            {caseType}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Consultation;
