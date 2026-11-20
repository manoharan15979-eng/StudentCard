import { Search } from "lucide-react";
import "../styles/StudentList.css";

function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <label className="search-bar">
      <Search size={18} aria-hidden="true" />
      <input
        type="search"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        placeholder="Search students..."
        aria-label="Search students"
      />
    </label>
  );
}

export default SearchBar;
