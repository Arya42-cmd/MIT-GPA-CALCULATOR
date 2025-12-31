import React, { useState } from 'react';
import './index.css';

const App = () => {
  const [subjects, setSubjects] = useState([
    { name: '', credits: '', grade: '' }
  ]);
  const [calculatedGPA, setCalculatedGPA] = useState(0);

  const addSubject = () => {
    setSubjects([...subjects, { name: '', credits: '', grade: '' }]);
  };

  const updateSubject = (index, field, value) => {
    const newSubjects = [...subjects];
    newSubjects[index][field] = value;
    setSubjects(newSubjects);
  };

  const calculateGPA = () => {
    let totalCredits = 0;
    let totalPoints = 0;
    subjects.forEach(subject => {
      const grade = parseFloat(subject.grade);
      const credits = parseFloat(subject.credits);
      if (!isNaN(grade) && !isNaN(credits)) {
        totalCredits += credits;
        totalPoints += grade * credits;
      }
    });
    const gpa = totalCredits ? (totalPoints / totalCredits).toFixed(2) : 0;
    setCalculatedGPA(gpa);
  };

  return (
    <div className="heading">
      <h1>🎓 MIT GPA Calculator</h1>
      <p>Calculate your GPA based on MIT's grading system.</p>

      {subjects.map((subject, index) => (
        <div className="subject-card" key={index}>
          <input
            type="text"
            placeholder="Subject Name"
            value={subject.name}
            onChange={e => updateSubject(index, 'name', e.target.value)}
          />
          <input
            type="number"
            placeholder="Credits"
            value={subject.credits}
            onChange={e => updateSubject(index, 'credits', e.target.value)}
          />
          <select
            value={subject.grade}
            onChange={e => updateSubject(index, 'grade', e.target.value)}
          >
            <option value="">Grade</option>
            <option value="10">A+</option>
            <option value="9">A</option>
            <option value="8">B</option>
            <option value="7">C</option>
            <option value="6">D</option>
            <option value="5">E</option>
            <option value="0">F/W</option>
          </select>
        </div>
      ))}

      <button onClick={addSubject}>➕ Add Subject</button>
      <button onClick={calculateGPA}>✅ Calculate GPA</button>

      <div className="gpa-output">
        <h2>Your GPA: <span>{calculatedGPA}</span></h2>
      </div>

      <footer>
        <p>Made for MIT Manipal students</p>
        <p>By M.Arya </p>
      </footer>
    </div>
  );
};

export default App;
