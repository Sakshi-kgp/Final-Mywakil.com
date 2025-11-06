import React, { useState, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Lawyers from "../data/Lawyers";

function LawyerList() {
  const navigate = useNavigate();
  const { caseType } = useParams();

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("none");

  // Get all lawyers for this specialization
  const categoryLawyers = useMemo(() => {
    return Lawyers.filter(
      (l) => l.specialization?.toLowerCase() === caseType?.toLowerCase()
    );
  }, [caseType]);

  // Apply search and sorting
  const filtered = useMemo(() => {
    let result = [...categoryLawyers];

    // Search by name
    if (search.trim() !== "") {
      result = result.filter((l) =>
        l.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Sorting
    if (sortBy === "rating") {
      result.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    } else if (sortBy === "experience") {
      result.sort(
        (a, b) => parseInt(b.experience) - parseInt(a.experience)
      );
    }

    return result;
  }, [categoryLawyers, search, sortBy]);

  // Determine which empty state to show
  const showEmptyCategory = categoryLawyers.length === 0;
  const showEmptySearch = categoryLawyers.length > 0 && filtered.length === 0;

  return (
    <div className="min-h-screen bg-white text-[#0B132B] flex flex-col items-center py-10 px-4">
      <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center capitalize">
        {caseType} Lawyers
      </h1>

      <button
        onClick={() => navigate(-1)}
        className="text-blue-600 hover:underline mb-6"
      >
        ← Back to case types
      </button>

      {/* Search and Sort Controls */}
      {categoryLawyers.length > 0 && (
        <div className="flex flex-col sm:flex-row gap-3 mb-8 w-full max-w-3xl">
          <input
            type="text"
            placeholder="Search lawyer by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="none">Sort by</option>
            <option value="rating">Rating (High → Low)</option>
            <option value="experience">Experience (High → Low)</option>
          </select>
        </div>
      )}

      {/* Display lawyers or messages */}
      {filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 animate-fadeIn">
          {filtered.map((lawyer) => (
            <div
              key={lawyer.id}
              onClick={() => navigate(`/lawyer/${lawyer.id}`)}
              className="bg-white border border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all p-6 rounded-xl cursor-pointer text-center"
            >
              <img
                src={lawyer.photo}
                alt={lawyer.name}
                className="w-24 h-24 mx-auto rounded-full object-cover mb-3 border-2 border-blue-200"
              />
              <h3 className="text-lg font-semibold text-blue-800">
                {lawyer.name}
              </h3>
              <p className="text-sm uppercase tracking-wide text-gray-500 mb-1">
                {lawyer.specialization}
              </p>
              <p className="text-gray-500 text-xs mb-2">
                {lawyer.experience} • ⭐ {lawyer.rating}
              </p>
              <p className="text-gray-700 text-sm">{lawyer.about}</p>
            </div>
          ))}
        </div>
      ) : showEmptyCategory ? (
        <p className="text-gray-500 mt-6">
          No lawyers found for this category.
        </p>
      ) : showEmptySearch ? (
        <p className="text-gray-500 mt-6">
          No lawyers match your search.
        </p>
      ) : null}
    </div>
  );
}

export default LawyerList;
