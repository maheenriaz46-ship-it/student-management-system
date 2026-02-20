export default function StudentCard({ student, deleteStudent, openModal }) {
  return (
    <div className="card" onClick={() => openModal(student)}>
      <h3>{student.name}</h3>
      <p>Age: {student.age}</p>
      <p>Course: {student.course}</p>
      <p>Email: {student.email}</p>

      <button
        onClick={(e) => {
          e.stopPropagation();
          if (window.confirm("Are you sure?")) {
            deleteStudent(student.id);
          }
        }}
      >
        Delete
      </button>
    </div>
  );
}
