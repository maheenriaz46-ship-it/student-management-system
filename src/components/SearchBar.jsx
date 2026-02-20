export default function SearchBar({ search, setSearch }) {
  return (
    <input
      className="search"
      placeholder="Search by name or email or age..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}
