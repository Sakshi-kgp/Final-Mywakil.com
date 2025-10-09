import React, { useState } from 'react';

function KnowYourRights() {
  const [situation, setSituation] = useState('');
  const [rights, setRights] = useState('');

  const getRights = () => {
    const text = situation.toLowerCase();
    let response = "Sorry, I couldn’t find exact rights for this. Please contact a lawyer for accurate advice.";

    if (text.includes('fired') || text.includes('termination')) {
      response = "If you were terminated without notice, you may have rights under labor law. Employers must usually provide notice or severance unless dismissed for misconduct. You can file a complaint at the Labour Commissioner’s office.";
    } 
    else if (text.includes('police') || text.includes('arrest')) {
      response = "You have the right to remain silent and to be informed of the reason for your arrest. You also have the right to contact a lawyer and have someone informed of your arrest.";
    } 
    else if (text.includes('tenant') || text.includes('evict')) {
      response = "Tenants cannot be evicted without proper notice and due legal process. Landlords must issue written notice and follow rent control laws applicable in your area.";
    }
    else if (text.includes('accident') || text.includes('road')) {
      response = "In case of a road accident, you have the right to free first aid at any hospital and to file an FIR. Insurance companies must settle claims if all documents are provided.";
    }
    else if (text.includes('marriage') || text.includes('divorce')) {
      response = "Marriage and divorce laws vary by religion. You have the right to seek divorce through court and claim maintenance or alimony under applicable personal laws.";
    }

    setRights(response);
  };

  return (
    <div className="bg-[#f3f6fb] py-16 px-6 md:px-20 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-[#0a3b74] mb-6">
        Know Your Rights
      </h2>
      <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
        Enter your situation below and get an overview of your legal rights under Indian law.
      </p>

      <div className="max-w-xl mx-auto">
        <textarea
          value={situation}
          onChange={(e) => setSituation(e.target.value)}
          placeholder="Describe your situation (e.g. I was fired without notice)..."
          className="w-full p-4 rounded-2xl border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows="4"
        ></textarea>

        <button
          onClick={getRights}
          className="mt-4 w-full bg-[#0a3b74] text-white py-3 rounded-2xl font-semibold hover:bg-[#0c4da2] transition duration-300"
        >
          Check My Rights
        </button>
      </div>

      {rights && (
        <div className="mt-8 bg-white p-6 rounded-2xl shadow-md text-left max-w-xl mx-auto">
          <h3 className="text-xl font-semibold text-[#0a3b74] mb-3">Your Rights:</h3>
          <p className="text-gray-700 leading-relaxed">{rights}</p>
        </div>
      )}
    </div>
  );
}

export default KnowYourRights;
