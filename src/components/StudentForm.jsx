import { useState } from "react";

export default function StudentForm({ addStudent }) {
  const [student, setStudent] = useState({
    name: "",
    age: "",
    course: "",
    email: ""
  });

  function handleChange(e) {
    setStudent({ ...student, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!student.name || !student.age || !student.course || !student.email) {
      alert("All fields required!");
      return;
    }

    addStudent(student);
    setStudent({ name: "", age: "", course: "", email: "" });
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" value={student.name} onChange={handleChange}/>
      <input name="age" placeholder="Age" value={student.age} onChange={handleChange}/>
      <input name="course" placeholder="Course" value={student.course} onChange={handleChange}/>
      <input name="email" placeholder="Email" value={student.email} onChange={handleChange}/>
      <button>Add Student</button>
    </form>
  );
}
