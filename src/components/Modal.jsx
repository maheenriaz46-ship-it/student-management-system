export default function Modal({ student, close }) {
  if (!student) return null;

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>{student.name}</h2>
        <p>Age: {student.age}</p>
        <p>Course: {student.course}</p>
        <p>Email: {student.email}</p>
        <button onClick={close}>Close</button>
      </div>
    </div>
  );
}
