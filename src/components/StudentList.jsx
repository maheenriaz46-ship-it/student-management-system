import StudentCard from "./StudentCard";

export default function StudentList({ students, deleteStudent, openModal }) {
  if (students.length === 0) return <p>No students found.</p>;

  return (
    <div className="list">
      {students.map((s) => (
        <StudentCard
          key={s.id}
          student={s}
          deleteStudent={deleteStudent}
          openModal={openModal}
        />
      ))}
    </div>
  );
}
