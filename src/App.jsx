import { useState } from "react";
import Header from "./components/Header";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import SearchBar from "./components/SearchBar";
import CourseFilter from "./components/CourseFilter";
import Modal from "./components/Modal";
import useLocalStorage from "./hooks/useLocalStorage";
import { exportCSV } from "./utils/exportCSV";
import "./index.css";

function App() {
  const [students, setStudents] = useLocalStorage("students", []);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  function addStudent(student) {
  const newStudent = {
    ...student,
    id: crypto.randomUUID() // made a unique ID
  };

  setStudents(prev => [...prev, newStudent]);
}


  function deleteStudent(id) {
    setStudents(students.filter((s) => s.id !== id));
  }

  const filtered = students.filter(
    (s) =>
      (filter === "All" || s.course === filter) &&
      (s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.email.toLowerCase().includes(search.toLowerCase()) ||
        s.age.toString().includes(search.toString()))
  );

  return (
    <div className="container">
      <Header totalStudents={students.length} />         // props passed

      <StudentForm addStudent={addStudent} />             //props passed
      <SearchBar search={search} setSearch={setSearch} />   // props passed
      <CourseFilter filter={filter} setFilter={setFilter} />
      <button onClick={() => exportCSV(filtered)}>Export CSV</button>

      <StudentList students={filtered} deleteStudent={deleteStudent} openModal={setSelected} /> // props passed
      <Modal student={selected} close={() => setSelected(null)} />  // props passed
    </div>
  );
}

export default App;
