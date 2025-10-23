import React, { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("TitleUp");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ query, author, category, sort, page: 1 });
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "20px" }}>
      <input type="text" placeholder="Search by title" value={query} onChange={(e) => setQuery(e.target.value)} />
      <input type="text" placeholder="Filter by author" value={author} onChange={(e) => setAuthor(e.target.value)} />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        <option value="Fiction">Fiction</option>
        <option value="Science">Science</option>
        <option value="Technology">Technology</option>
      </select>
      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="TitleUp">Title ↑</option>
        <option value="TitleDown">Title ↓</option>
        <option value="PriceUp">Price ↑</option>
        <option value="PriceDown">Price ↓</option>
      </select>
      <button type="submit">Search</button>
    </form>
  );
}

export default SearchBar;
