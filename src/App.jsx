import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const student = {
    name: "Yogendra Reddy",
    course: "B.Tech CSE",
    year: "2nd Year",
    college: "KL University"
  };

  return (
    <div className="container">
      <h2>Responsive Student Info</h2>
      <div className={isMobile ? "vertical" : "horizontal"}>
        <div className="card">
          <p><strong>Name:</strong> {student.name}</p>
          <p><strong>Course:</strong> {student.course}</p>
        </div>
        <div className="card">
          <p><strong>Year:</strong> {student.year}</p>
          <p><strong>College:</strong> {student.college}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
