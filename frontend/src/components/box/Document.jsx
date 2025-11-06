import React, { useState } from "react";
import jsPDF from "jspdf";
import {
  FileText,
  Briefcase,
  Building2,
  FileSignature,
  FileCheck,
  X,
} from "lucide-react";

function Document() {
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [formData, setFormData] = useState({});

  const docs = [
    {
      title: "Affidavit Generator",
      desc: "Create legally valid affidavits easily in minutes.",
      icon: <FileText className="w-10 h-10 text-blue-600" />,
      fields: ["Full Name", "Father's Name", "Address", "Purpose"],
    },
    {
      title: "Company Registration",
      desc: "Register your business online with verified documents.",
      icon: <Building2 className="w-10 h-10 text-blue-600" />,
      fields: ["Company Name", "Owner Name", "Email", "Business Type"],
    },
    {
      title: "Rental Agreement",
      desc: "Generate customized rental agreements with e-signature support.",
      icon: <FileSignature className="w-10 h-10 text-blue-600" />,
      fields: ["Tenant Name", "Landlord Name", "Property Address", "Rent Amount"],
    },
    {
      title: "Power of Attorney",
      desc: "Easily draft Power of Attorney documents online.",
      icon: <Briefcase className="w-10 h-10 text-blue-600" />,
      fields: ["Grantor Name", "Grantee Name", "Purpose", "Duration"],
    },
    {
      title: "Legal Notice",
      desc: "Send professional legal notices using ready templates.",
      icon: <FileCheck className="w-10 h-10 text-blue-600" />,
      fields: ["Sender Name", "Receiver Name", "Subject", "Details"],
    },
  ];

  const handleChange = (e, field) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const handleGeneratePDF = () => {
    const doc = new jsPDF();

    // 🔹 MyWakil.com Logo Text
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(0, 0, 0);
    doc.text("MyWakil", 20, 20);
    doc.setTextColor(0, 102, 255);
    doc.text(".com", 53, 20);

    // 🔹 Document Title
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(16);
    doc.text(selectedDoc.title, 20, 35);

    // 🔹 User-entered details
    doc.setFontSize(12);
    let y = 50;
    Object.keys(formData).forEach((key) => {
      doc.text(`${key}: ${formData[key]}`, 20, y);
      y += 10;
    });

    // 🔹 Footer
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text("Generated via MyWakil.com • Trusted Legal Assistance", 20, 280);

    // 🔹 Save file
    doc.save(`${selectedDoc.title}.pdf`);
    setSelectedDoc(null);
    setFormData({});
  };

  return (
    <div className="min-h-screen bg-white text-[#0B132B] flex flex-col items-center py-10 px-4">
      <h1 className="text-4xl font-bold text-blue-700 mb-8 text-center">
        Generate Legal Documents
      </h1>
      <p className="text-gray-600 max-w-2xl text-center mb-10">
        Choose from a variety of document types below. Fill out the form to
        instantly create your custom legal document.
      </p>

      {/* Grid of Document Cards */}
      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {docs.map((doc, index) => (
          <div
            key={index}
            className="bg-blue-50 hover:bg-blue-100 transition-all duration-300 p-6 rounded-2xl shadow-md flex flex-col items-center text-center hover:scale-105"
          >
            <div className="mb-4">{doc.icon}</div>
            <h3 className="text-xl font-semibold text-blue-700 mb-2">
              {doc.title}
            </h3>
            <p className="text-gray-600 text-sm mb-4">{doc.desc}</p>
            <button
              onClick={() => setSelectedDoc(doc)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Generate Now
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedDoc && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white rounded-2xl shadow-xl w-[90%] sm:w-[450px] p-6 relative">
            <button
              onClick={() => setSelectedDoc(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-blue-700"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="text-2xl font-semibold text-blue-700 mb-4">
              {selectedDoc.title}
            </h2>

            <form className="flex flex-col gap-3">
              {selectedDoc.fields.map((field, i) => (
                <input
                  key={i}
                  type="text"
                  placeholder={field}
                  value={formData[field] || ""}
                  onChange={(e) => handleChange(e, field)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ))}
              <button
                type="button"
                onClick={handleGeneratePDF}
                className="mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Generate PDF
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Document;
