// TopicSearch.js
import React, { useState } from "react";
import { Search, BookOpen, Tag } from "lucide-react";
import "./TopicSearch.css";

const TopicSearch = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState("");

  // In-memory topic data
  const topics = [
    { id: 1, name: "Thermodynamics", category: "Physics" },
    { id: 2, name: "Organic Chemistry", category: "Chemistry" },
    { id: 3, name: "Calculus", category: "Mathematics" },
    { id: 4, name: "Cell Biology", category: "Biology" },
    { id: 5, name: "Quantum Mechanics", category: "Physics" },
    { id: 6, name: "Linear Algebra", category: "Mathematics" },
    { id: 7, name: "Thermochemistry", category: "Chemistry" },
  ];

  // Filter topics based on search term (case-insensitive)
  const filteredTopics = topics.filter((topic) => {
    const trimmedSearch = searchTerm.trim().toLowerCase();

    // If search is empty or only whitespace, show all topics
    if (trimmedSearch === "") {
      return true;
    }

    // Otherwise filter by name
    return topic.name.toLowerCase().includes(trimmedSearch);
  });

  // Handle search input change with error handling
  const handleSearchChange = (e) => {
    const value = e.target.value;

    // Update search term
    setSearchTerm(value);

    // Clear error initially
    setError("");

    // Handle empty input gracefully - show helpful message
    if (value.trim() === "" && value.length > 0) {
      setError("Please enter a valid search term");
      return;
    }

    // Check if there are no results for non-empty search
    const trimmedValue = value.trim().toLowerCase();
    if (trimmedValue !== "") {
      const hasResults = topics.some((topic) =>
        topic.name.toLowerCase().includes(trimmedValue)
      );

      if (!hasResults) {
        setError("No topics match your search");
      }
    }
  };

  return (
    <div className="topic-search-container">
      {/* Header */}
      <div className="header">
        <h1 className="title">TOTLE Catalogue Management</h1>
        <p className="subtitle">Browse and search topics</p>
      </div>

      {/* Search Input */}
      <div className="search-wrapper">
        <div className="search-icon">
          <Search size={20} />
        </div>
        <input
          type="text"
          placeholder="Search topics by name..."
          value={searchTerm}
          onChange={handleSearchChange}
          className={`search-input ${error ? "search-input-error" : ""}`}
          aria-label="Search topics"
          aria-invalid={error ? "true" : "false"}
        />
        {error && <div className="error-message">{error}</div>}
      </div>

      {/* Results Count */}
      {searchTerm.trim() && !error && (
        <div className="results-count">
          Found {filteredTopics.length}
          {filteredTopics.length === 1 ? "topic" : "topics"}
        </div>
      )}

      {/* Empty state message when no search term */}
      {!searchTerm.trim() && !error && (
        <div className="info-message">
          Showing all topics. Start typing to search.
        </div>
      )}

      {/* Topic Cards */}
      {filteredTopics.length > 0 ? (
        <div className="topics-grid">
          {filteredTopics.map((topic) => (
            <div key={topic.id} className="topic-card">
              <div className="topic-card-content">
                <div className="topic-icon">
                  <BookOpen size={24} />
                </div>
                <div className="topic-details">
                  <h3 className="topic-name">{topic.name}</h3>
                  <div className="topic-category">
                    <Tag size={16} />
                    <span>{topic.category}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        // No Results Message
        <div className="no-results">
          <div className="no-results-icon">
            <Search size={30} />
          </div>
          <h3 className="no-results-title">No topics found</h3>
          <p className="no-results-text">Try adjusting your search term</p>
        </div>
      )}
    </div>
  );
};

export default TopicSearch;
