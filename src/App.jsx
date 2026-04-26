import { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { name: "Aman", score: 78 },
    { name: "Riya", score: 45 },
    { name: "Karan", score: 90 },
    { name: "Neha", score: 32 },
  ]);

  const [name, setName] = useState("");
  const [score, setScore] = useState("");

  // Add Student
  const addStudent = () => {
    if (name.trim() === "" || score === "") return;

    const newStudent = {
      name,
      score: Number(score),
    };

    setStudents([...students, newStudent]);
    setName("");
    setScore("");
  };

  // Update Score
  const updateScore = (index, newScore) => {
    const updated = [...students];
    updated[index].score = Number(newScore);
    setStudents(updated);
  };

  // Stats
  const total = students.length;
  const passed = students.filter((s) => s.score >= 40).length;
  const avg =
    total > 0
      ? Math.round(
          students.reduce((sum, s) => sum + s.score, 0) / total
        )
      : 0;

  return (
    <div className="app">
      <div className="card">
        <h1>Student Scoreboard</h1>

        {/* Top Section */}
        <div className="top-section">
          <div className="register-box">
            <h2>Register Student</h2>

            <input
              type="text"
              placeholder="Student name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="number"
              placeholder="Score (0–100)"
              value={score}
              onChange={(e) => setScore(e.target.value)}
            />

            <button onClick={addStudent}>+ Add</button>
          </div>

          <div className="stats">
            <div className="box">
              <p>Total</p>
              <h3>{total}</h3>
            </div>

            <div className="box">
              <p>Passed</p>
              <h3>{passed}</h3>
            </div>

            <div className="box">
              <p>Avg Score</p>
              <h3>{avg}</h3>
            </div>
          </div>
        </div>

        {/* Table Section */}
        <div className="table-section">
          <div className="table-head">
            <h2>Student Records</h2>
            <span>{total} entries</span>
          </div>

          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Score</th>
                <th>Status</th>
                <th>Update</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student, index) => (
                <tr key={index}>
                  <td>{student.name}</td>
                  <td>{student.score}</td>

                  <td
                    className={
                      student.score >= 40 ? "pass" : "fail"
                    }
                  >
                    {student.score >= 40 ? "Pass" : "Fail"}
                  </td>

                  <td>
                    <input
                      className="small"
                      type="number"
                      defaultValue={student.score}
                      onChange={(e) =>
                        updateScore(index, e.target.value)
                      }
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <footer>
          ACADEMIC TERMINAL · SECURE SESSION
        </footer>
      </div>
    </div>
  );
}

export default App;