export default function CourseFilter({ filter, setFilter }) {
  return (
    <select value={filter} onChange={(e) => setFilter(e.target.value)}>
      <option value="All">All Courses</option>
      <option value="CS">CS</option>
      <option value="DLD">DLD</option>
      <option value="IT">IT</option>
      <option value="DSA">DSA</option>
      <option value="SE">SE</option>
      <option value="OS">OS</option>
    </select>
  );
}
