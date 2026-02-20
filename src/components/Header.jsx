import { useEffect, useState } from "react";

export default function Header({ totalStudents }) { // child (prop received)
  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    document.body.className = dark ? "dark" : "";
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <header className="header">
      <div>
        <h2>Student Management System</h2>
        <p style={{fontSize:"14px", marginTop:"5px"}}>
          Total Students: <b>{totalStudents}</b>
        </p>
      </div>

      <button onClick={() => setDark(!dark)}>
        {dark ? "Light Mode" : "Dark Mode"}
      </button>
    </header>
  );
}
